const express =require("express");
const router =express.Router({ mergeParams:true}); 
//mergeparam use hoto jr parent ani child value madhe kahi conflict zala tr childe precendence ghete 
const wrapaync =require("../utils/WrapAsync.js");
const Reviews = require('../models/review.js');
const Listing = require('../models/listing.js');
const {validateReview, isloggedIn,IsAuthor}=require('../middleware.js');
const reviewController=require('../Controller/review.js')


// review route post

router.post("/",validateReview, isloggedIn,
     wrapaync( reviewController.createReview));

//review delete 

router.delete('/:reviewId', isloggedIn,IsAuthor,
     wrapaync(reviewController.destroyReviews));

module.exports =router;