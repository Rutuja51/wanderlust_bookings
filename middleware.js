const Listing = require('./models/listing');
const ExpressError = require('./utils/ExpressError');
const {listingSchema,reviewSchema} = require('./schema');
const Review = require('./models/reviews');

module.exports.isLoggedIn = (req,res,next) =>{
    if(!req.isAuthenticated()){
        //redirect URL
        req.session['redirectUrl']=req.originalUrl;
        req.flash("error","You must logged in to create lisitings");
        return res.redirect("/login");
    }
    next();
}

module.exports.saveRedirectUrl = (req,res,next) =>{
    if(req.session['redirectUrl']){
        res.locals.redirectUrl = req.session['redirectUrl'];
    }
    next();
}

// Showing owner of each listing
module.exports.isOwner = async (req,res,next) =>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currentUser._id)){
        req.flash("error","You are not owner of this list");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

// Showing author is shwoing for each review
module.exports.isReviewAuthor = async (req,res,next) =>{
    let {id,reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author._id.equals(res.locals.currentUser._id)){
        req.flash("error","You are not the author of this Review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}
// lisitng schema Validation (Server side validation for lisitng)
module.exports.validateListing = (req,res,next)=>{
    let {error} = listingSchema.validate(req.body);
    // console.log(req.body)
    if(error){
        let errmsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errmsg);
    }
    else{
        next();
    }
}

// reviews schema Validation (Server side validation for review)
module.exports.validateReview = (req,res,next)=>{
    let {error} = reviewSchema.validate(req.body);

    if(error){
        let errmsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errmsg);
    }else{
        next();
    }
}