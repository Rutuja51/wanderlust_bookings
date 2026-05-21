const express = require('express');
const router = express.Router({mergeParams:true});
const wrapAsync = require('../utils/wrapAsync.js');
const {validateReview,isLoggedIn,isReviewAuthor} = require('../middleware.js');
const reviewController = require('../controllers/reviews.js');

//Reviews Post route
router.post("/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.createReview)
);

//POST Delete Route
router.delete("/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.deleteReview)
)
// Error handling for Route Not found

module.exports = router;