const Listing = require('../models/listing.js');
const mbxGocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGocoding({ accessToken: mapToken });

//index route
module.exports.index= async (req, res) => {
    const AllListings = await Listing.find();
    res.render("listing/index.ejs", { AllListings });
}

module.exports.newlistingForm= (req, res) => {
    res.render("listing/new.ejs");
};


module.exports.showlistings=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews", populate:{ path:'author'}}).populate('owner');
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        return res.redirect("/listings");
    };
    res.render("listing/show.ejs", { listing });
}

module.exports.createlisting= async (req, res, next) => {
    let response = await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1
})
  .send()

    let url=req.file.path;
    let filename=req.file.filename;
    const newlisting = new Listing(req.body.listing);
    newlisting.owner=req.user._id;
    newlisting.image={filename,url};
    newlisting.geometry=response.body.features[0].geometry;
    let savelisting=  await newlisting.save();
    console.log(savelisting);
    req.flash("success","new Listing Created!");
    res.redirect('/listings');
};

module.exports.renderEditform=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
     if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        return res.redirect("/listings");
    };
    let originalImageurl= listing.image.url;
     originalImageurl = originalImageurl.replace("/upload","/upload/w_250");
    res.render("listing/edit.ejs", { listing , originalImageurl});
};


module.exports.updatelistnig=async (req, res) => {
    let { id } = req.params;
    let listing=await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if( typeof req.file !=='undefined'){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url , filename};
     await listing.save();
    }
    req.flash("success"," Listing Updated!");
    res.redirect(`/listings/${id}`);
}

module.exports.destorylisting=async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success"," Listing Deleted!");
    res.redirect('/listings');
}