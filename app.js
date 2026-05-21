if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const ExpressError = require('./utils/ExpressError.js');
const listingsRouter = require('./routes/listings.js');
const reviewsRouter = require('./routes/reviews.js');
const userRouter= require("./routes/user.js");
const session = require('express-session');
const MongoStore = require("connect-mongo").default;
const flash = require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require("./models/user.js");
const app =express();
const port =8080;
const DB_URL =process.env.ATLASDB_URL;

const store = MongoStore.create({
    mongoUrl: DB_URL,
    crypto: {
        secret: process.env.SECRET
    },
    touchAfter: 24 * 3600
});

store.on("error",()=>{
    console.log("Error in Mongo Session Store",err);
})
const sessionOptions={
    store,
    secret: process.env.SECRET,
    resave : false,
    saveUninitialized :true
}

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs")

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"/public")))



app.engine('ejs',ejsMate);  // to create templates with JS code on temlate

main().then(()=>{
    console.log("Connected to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(DB_URL);

}


// app.get("/",(req,res)=>{
//     res.send("Current app working suceesully...!");
// })

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());  // add user info into session
passport.deserializeUser(User.deserializeUser()); // remove user info from session


app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currentUser = req.user;
    next();
})

app.use("/listings",listingsRouter); // taking all routes from lisitngs
app.use("/listings/:id/reviews",reviewsRouter); // taking all routes from reviews
app.use("/",userRouter); // taking all routes from user
 
app.all("/{*splat}",(req,res,next)=>{
    next(new ExpressError(404,"Page Not found"));
})
// Error handling Middleware
app.use((err,req,res,next)=>{
    let {statusCode=500,message="Something went wrong..."} = err;
    //res.status(statusCode).send(message);
    res.status(statusCode).render("error.ejs",{err});
})
app.listen(port,()=>{
    console.log("Server is running at port 8080...");
})


