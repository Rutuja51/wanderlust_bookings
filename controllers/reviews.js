
const ExpressError = require('../utils/ExpressError.js');
const {reviewSchema,listingSchema} = require('../schema.js');
const Review = require('../models/reviews.js');
const Listing = require('../models/listing.js');
module.exports.createReview = async (req,res)=>{
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing['reviews'].push(newReview);

    await newReview.save();
    await listing.save();
    req.flash("success","Review Added!");
    res.redirect(`/listings/${listing._id}`);
}

module.exports.deleteReview = async (req,res)=>{
    let {id,reviewId} = req.params;

    // Deleting review from Lisitng reviews array
    let listing = await Listing.findByIdAndUpdate(id,{$pull : {reviews:reviewId}},{new:true});

    // Deleteing review by ID frOm Review
    let review = await Review.findByIdAndDelete(reviewId,{new:true}); 
    
    req.flash("success","Review Deleted!");
    res.redirect(`/listings/${id}`);
}