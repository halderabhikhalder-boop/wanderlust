const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");


async function main() {
      await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
    
}



const initDB=async()=>{
    await Listing.deleteMany({});
   initData.data= initData.data.map((obj)=>({...obj,owner:"6b3116e3b0d2d70de53814c9"}))
    await Listing.insertMany(initData.data);
    console.log("data was initialized");


}

initDB();

main().then(res=>{
    console.log("connected to db")
})
.catch(err=>{
    console.log(err)
})