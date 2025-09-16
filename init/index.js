const mongoose = require("mongoose");
const Listing= require('../models/listing.js');
const initdata=require('./data.js');

const Mongourl = 'mongodb://127.0.0.1:27017/wanderlust';

main().catch((err)=>console.log(err));

async function main() {
   await mongoose.connect(Mongourl);
}

const initDB= async ()=>{
    await Listing.deleteMany({});
    initdata.data=initdata.data.map((obj) => ({...obj , owner:"68bf31257ebdb79274db84c1"}));
    await Listing.insertMany(initdata.data);
    console.log("data was save");
}
initDB();