const Listing = require("../models/listing");
const Review = require("../models/review");


module.exports.createReview = async (req,res) => {
    let listing = await Listing.findById(req.params.id);//found the listing by id
    let newReview = new Review(req.body.review);//create a new review which store data from form
    newReview.author = req.user._id;
    listing.reviews.push(newReview);//store the new review in listing that we found by id

    await newReview.save();//we are sving the new review we created in line 111
    await listing.save();//we are saving the listing with review
     req.flash("success","New Review Created!");
    res.redirect(`/listings/${listing._id}`)
}

module.exports.destroyReview = async (req,res) => {
    let {id, reviewId} = req.params;
    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}})
    await Review.findByIdAndDelete(reviewId);
     req.flash("success","Review Deleted!");

    res.redirect(`/listings/${id}`);
}