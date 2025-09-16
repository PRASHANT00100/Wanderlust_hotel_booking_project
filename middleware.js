const Listing =require('./models/listing.js');
const Expresserror = require("./utils/ExpressError.js");
const {listingSchema,reviewSchema }=require("./Schema.js");
const Reviews = require('./models/review.js');

module.exports.isloggedIn=(req , res, next)=>{
   if(!req.isAuthenticated()){
    req.session.redirectUrl=req.originalUrl;
        req.flash("error", "You must be a logged in");
        return res.redirect('/login');
    }
    next();
};

module.exports.saveredirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
};

module.exports.IsOwner= async (req,res,next)=>{
    let {id}=req.params;
    let listing = await Listing.findById(id);
    if(! listing.owner.equals(res.locals.currUser._id)){
        req.flash("error", "you are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    };
    next();
}

// create a middleware function
module.exports.validatelisting= (req ,res, next)=>{
        const {error}=listingSchema.validate(req.body);
        if(error){
         let errmsg=error.details.map((el) => el.message).join(",");
            throw new Expresserror(404 ,errmsg);
        }else{
            next();
        }
};

// create a middleware function for review
module.exports.validateReview= (req ,res, next)=>{
        const {error}=reviewSchema.validate(req.body);
        if(error){
         let errmsg=error.details.map((el) => el.message).join(",");
            throw new Expresserror(404 ,errmsg);
        }else{
            next();
        }
};

module.exports.IsAuthor= async (req,res,next)=>{
    let {id , reviewId}=req.params;
    let review = await Reviews.findById(reviewId);
    if(! review.author.equals(res.locals.currUser._id)){
        req.flash("error", "you are not the author of this listing");
        return res.redirect(`/listings/${id}`);
    };
    next();
}
