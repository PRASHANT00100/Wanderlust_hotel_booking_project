const express =require("express");
const router = express.Router();
const wrapaync =require("../utils/WrapAsync.js");
const Listing = require('../models/listing.js');
const {isloggedIn , IsOwner, validatelisting}=require('../middleware.js');
const listingController=require("../Controller/listing.js")
const multer  = require('multer');
const {storage}=require('../CloudConfig.js')
const upload = multer({ storage });

router.route('/')
.get(wrapaync(listingController.index))
.post( isloggedIn,
    upload.single('listing[image]'),
    validatelisting,
    wrapaync( listingController.createlisting))

router.get("/new", isloggedIn, listingController.newlistingForm);

router.route('/:id')
.get( wrapaync( listingController.showlistings))
.put(isloggedIn, IsOwner, upload.single('listing[image]'),validatelisting, 
    wrapaync( listingController.updatelistnig))
.delete(IsOwner, 
     wrapaync(listingController.destorylisting))


router.get("/:id/edit", isloggedIn,IsOwner,
     wrapaync( listingController.renderEditform))

module.exports = router;