const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapasync.js")
const expressError=require("../utils/expressError.js")
const {listing_schema,reviewSchema}=require("../schema.js")
const Listing=require("../models/listing.js")
const {isLoggedIn}=require("../middleware.js");


const validateListing =(req,res,next)=>{
    let {error}=listing_schema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>err.message).join(",");
        throw new expressError(400,errMsg);

    }else{
        next();
    }
}




//index route
router.get("/",
    wrapAsync(async(req,res)=>{
const allListings =await Listing.find({})
    res.render("listings/index.ejs",{allListings})
}));

//new route

router.get("/new",isLoggedIn,(req,res)=>{
   
    res.render("listings/new.ejs")
})


//create route
router.post("/"
    ,isLoggedIn,wrapAsync(async(req,res,next)=>{
       let result= listing_schema.validate(req.body);
       console.log(result)
       
    
          const newListing=  new Listing(req.body.listing);
    await newListing.save();
    req.flash("success","New listing created : ");
    res.redirect("/Listings")

    

}));

//show route
router.get("/:id",wrapAsync(async(req,res)=>{
    let {id}=req.params;
  const listing= await Listing.findById(id).populate("reviews");
  if(!listing){
    req.flash("error","Listing you requested for does not exist !")
    return res.redirect("/Listings")
  }
  res.render("listings/show.ejs",{listing})
}));


//edit route
router.get("/:id/edit",isLoggedIn,wrapAsync(async(req,res)=>{
      let {id}=req.params;
  const listing= await Listing.findById(id)
   if(!listing){
    req.flash("error","Listing you requested for does not exist !")
    return res.redirect("/Listings")
  }
 
  res.render("listings/edit.ejs",{listing})
}))
//update route
router.put("/:id",isLoggedIn,wrapAsync(async(req,res)=>{
    let {id}=req.params;
     if(!req.body.listing){
          throw  new expressError(400,"send valid data for listing")
        }
  await  Listing.findByIdAndUpdate(id,{...req.body.listing})
   req.flash("success","Listing updated : ");
  res.redirect(`/Listings/${id}`)
}))


//delete route

router.delete("/:id/delete",isLoggedIn,wrapAsync(async(req,res)=>{
     let {id}=req.params;
  await  Listing.findByIdAndDelete(id)
  req.flash("success","Listing deleted : ");
  res.redirect(`/Listings`)
}))


module.exports = router;