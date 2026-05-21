const User = require('../models/user.js');
// const passport =require('passport');
// const {saveRedirectUrl} = require('../middleware.js');

module.exports.signUpForm = (req,res) =>{
    res.render("users/signup.ejs");
}

module.exports.signUp = async (req,res)=>{
    try{
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        req.login(registeredUser,(err)=>{
            if(err){
                return next();
            }
            else{
                req.flash("success", "Welcome to Wanderlust");
                res.redirect("/listings");
            }
        });
        
    }catch(error){
        req.flash("error","User with give username is already exists.");
        res.redirect("/signup");
    }

}

module.exports.loginForm = (req,res)=>{
    res.render("users/login.ejs");
}

module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back to Wanderlusr !");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

module.exports.logout = (req,res)=>{
    req.logOut((err)=>{
        if(err){
            next(err);
        }
        else{
            req.flash("success","Ypu are loggedOut");
            res.redirect("/listings");
        }
    });
}