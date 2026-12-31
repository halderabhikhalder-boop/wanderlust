const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapasync.js")
const expressError=require("../utils/expressError.js")

const Review =require("../models/review.js");
const Listing=require("../models/listing.js")
const {validateReview,isLoggedIn,isReviewAuthor}=require("../middleware.js")




//reviews
router.post("/",validateReview,isLoggedIn,wrapAsync(async(req,res)=>{
   let listing= await Listing.findById(req.params.id)
   let newReview= new Review(req.body.review)
   newReview.author=req.user._id;
   listing.reviews.push(newReview);
   await newReview.save();
   await listing.save();

   console.log("new review saved")
   req.flash("success","New review added : ");
   res.redirect(`/Listings/${listing._id}`)
   console.log(newReview)


}))

//delete review
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(async(req,res)=>{
    let {id,reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}})
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review deleted : ");
    res.redirect(`/Listings/${id}`)

}))

module.exports=router;