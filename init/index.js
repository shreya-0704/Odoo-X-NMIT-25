if(process.env.NODE_ENV!="production"){
  require('dotenv').config({ path: '../.env' })
}

const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");

// const dbUrl=process.env.ATLASDB_URL;
const MONGO_URL="mongodb://127.0.0.1:27017/eco-friendly";
main()
   .then(res => console.log("Connection successful"))
   .catch(err => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB=async()=>{
   await Listing.deleteMany({});
   let allListings=initData.data.map((obj)=>({...obj,owner:"68bbf539087a12a08e6c288d"}));
   await Listing.insertMany( allListings);
   console.log("Data initialised");
};

initDB();