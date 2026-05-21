const Listing = require('../models/listing.js');
const ExpressError = require('../utils/ExpressError.js');
const {listingSchema} = require('../schema.js');
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');

const mbxClient = require('@mapbox/mapbox-sdk');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({
    accessToken: mapToken
});
module.exports.index = async (req,res)=>{
    let listing = await Listing.find();
    // console.log(listing);
    res.render("listings/index.ejs",{listing :listing});
}

module.exports.renderNewForm = async (req,res)=>{

        res.render("listings/new.ejs") ;
}

module.exports.createListing = async (req,res)=>{

        let coordinate_res = await geocodingClient.forwardGeocode({
            query: req.body.listing.location,
            limit: 2
        }).send();
        
        let url = req.file.path;
        let filename = req.file.filename;
        let { listing } = req.body;
        
        let validation_result = listingSchema.validate(req.body);
        if(validation_result.error){
            throw new ExpressError(400,validation_result.error)
        }
        const newListing = new Listing(listing);
        newListing.owner = req.user._id;   // saving owner
        newListing.image={filename,url};
        newListing.geometry=coordinate_res.body.features[0].geometry;

        let result = await newListing.save();
        req.flash("success","New Listing Created!")
        res.redirect("/listings");  
}

module.exports.showListing = async (req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id)
    .populate({path:"reviews",populate:{
        path:"author",
    }})
    .populate("owner")
    
    
     if(listing){

        if(listing.geometry.coordinates.length == 0){
            let coordinate_res = await geocodingClient.forwardGeocode({
            query: listing.location,
            limit: 2
        }).send();
            listing.geometry = coordinate_res.body.features[0].geometry;
             await listing.save();
        }
         res.render("listings/show.ejs",{listing :listing});
     }
     else if(!listing){
        req.flash("error","Listing you requested for does not exist !")
        res.redirect("/listings");
     }
}

module.exports.editLisitng = async (req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        // throw new ExpressError(400,"Bad Request...,Please send Proper Data");
        req.flash("error", "Listing you requested for does not exist !")
        res.redirect("/listings");
    }
    
    let originalImageURL = listing.image.url;
    originalImageURL.replace("/upload","/upload/w_200");
    res.render("listings/edit.ejs",{listing :listing,originalImageURL:originalImageURL});
}

module.exports.updateListing = async (req,res)=>{
    let {id} = req.params;
    let updatedListing = req.body.listing;
    // let listing = await Listing.findById(id);

    //Updating map cordinates if location got chnaged
    let original_listing = await Listing.findById(id);
    if(updatedListing.location !== original_listing.location){
    let coordinate_res = await geocodingClient.forwardGeocode({
        query: updatedListing.location,
        limit: 2
    }).send();
    updatedListing.geometry = coordinate_res.body.features[0].geometry;
    }


    let listing = await Listing.findByIdAndUpdate(id,updatedListing,{new:true});
    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image={filename,url};
        await listing.save();  // after giving Cloud URL
    }
    
    // console.log(result);
    req.flash("success","Listing Updated!");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteListing = async (req,res)=>{
    let {id} = req.params;
    console.log(id);
    let listing = await Listing.findByIdAndDelete(id,{new:true});
    // console.log(listing);
    req.flash("success","Listing Deleted!");
    res.redirect("/listings");
    
}