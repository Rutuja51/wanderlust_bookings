const express = require('express');
const router = express.Router({mergeParams:true});
// const User = require('../models/user');
const wrapAsync = require('../utils/wrapAsync');
const passport =require('passport');
const {saveRedirectUrl} = require('../middleware.js');
const userController = require('../controllers/users.js');


router.route("/signup")
.get(userController.signUpForm)
.post(wrapAsync(userController.signUp));


router.route("/login")
.get(userController.loginForm)
.post(
    saveRedirectUrl,   // to having last visited path
    passport.authenticate('local', { failureRedirect: '/login', failureFlash: true }),
    userController.login
);

//Logout Route
router.get('/logout',
    userController.logout
);

module.exports = router;



// Combine Show signUp form , SignUp Route  in router.route("7signup")
// //SignUp Form
// router.get("/signup" ,userController.signUpForm);

// //SignUp Route
// router.post("/signup", wrapAsync(userController.signUp));



// Combine Login and Login Form in router.route("/login")
// //Login Form
// router.get("/login", userController.loginForm)

// //Login
// router.post("/login",
//     saveRedirectUrl,   // to having last visited path
//     passport.authenticate('local', { failureRedirect: '/login', failureFlash: true }),
//     userController.login
// );