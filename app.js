//only share env file development phase 
// apan env file to parayant use karato jo patrayant development chalu ahe
if(process.env.NODE_ENV != 'production'){
    require('dotenv').config();
}
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const path = require('path');
const methodoverride = require('method-override');
const ejsmate = require('ejs-mate');
const Expresserror = require("./utils/ExpressError.js");
const session =require('express-session');
const mongostore=require('connect-mongo');
const flash=require('connect-flash');
const passport=require('passport');
const LocalStrategy=require('passport-local');
const User =require('./models/User.js');


//Routers
const listingRouter =require("./routes/listing.js");
const reviewRouter =require("./routes/review.js");
const userRouter =require("./routes/user.js");
const { error } = require('console');


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodoverride('_method'));
app.engine('ejs', ejsmate);
app.use(express.static(path.join(__dirname,"/public")));

const dburl=process.env.ATLASDB_URL;
main().catch((err) => console.log(err));
async function main() {
    await mongoose.connect(dburl);
}

const store=mongostore.create({
    mongoUrl:dburl,
    crypto:{
        secret:process.env.SECRET,
        
    },
    touchAfter:24*3600,
})
store.on("error",()=>{
    console.log('error in monmngo session store' ,error)
})


// adding all the sessions and cookies concepts
//  and also a flash concept for dispalying the massege as a popup or flash

const sessionoption={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    Cookie:{
        expire:Date.now() + 7*24*60*60*100,
        maxAge:  7*24*60*60*100,
        httpOnly:true
    }
};



app.use(session(sessionoption));
app.use(flash());

//initializing the passport for user authentication 

app.use(passport.initialize());
app.use(passport.session());
passport.use( new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// this is middleware for the flash
app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
})


//all listings
app.use("/listings" , listingRouter);

// all reviews
app.use("/listings/:id/reviews" , reviewRouter);

// all userrouter
app.use("/" , userRouter);


app.all(/.*/, (req , res , next)=>{
    next(new Expresserror(404 , "something wents wrong"));
});

app.use(( err, req , res, next)=>{
    let{statusCode=500, message="something wents wronmng"} = err;
    res.render("error.ejs" , {message});
    
});

app.listen("8000", () => {
    console.log("port is listning");
});




