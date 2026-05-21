const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const {isLoggedIn,isOwner,validateListing} = require('../middleware.js');
const listingController = require("../controllers/listings.js");
const multer  = require('multer'); // multifomrat form parsing
const {storage} = require('../cloudConfig.js'); // storing image on cloud
const upload = multer({ storage })   // default path for multer to store images

//New Route 
router.get("/new",
    isLoggedIn,
    wrapAsync(listingController.renderNewForm)
);

// Combined Index and Creating Listing Routes
router.route("/")
.get(
    wrapAsync(listingController.index)
)
.post(
    isLoggedIn,
    validateListing,
    upload.single('listing[image][url]'), 
    wrapAsync(listingController.createListing)
);

// Combine Show Route , Update Route and Delete Route 
router.route("/:id")
.get(
wrapAsync(listingController.showListing)
)
.put(
    isLoggedIn,
    isOwner,
    validateListing,
    upload.single('listing[image][url]'),
    wrapAsync(listingController.updateListing)
)
.delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.deleteListing)
);

//Edit Route
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    validateListing,
    wrapAsync(listingController.editLisitng)
);



module.exports = router;






// Below Routes combined together above in router.route ("/:id")
// //Show Route 
// router.get("/:id",
//     wrapAsync(listingController.showListing)
// );
// //Update Route
// router.put("/:id",
//     isLoggedIn,
//     isOwner, 
//     validateListing,
//     wrapAsync(listingController.updateListing)
// );

// //Delete Route
// router.delete("/:id",
//     isLoggedIn,
//     isOwner,
//     wrapAsync(listingController.deleteListing)
// );