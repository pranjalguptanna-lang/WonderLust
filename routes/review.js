const express = require("express");
const router = express.Router({mergeParams: true });
const wrapAsync = require("../util/wrapAsync.js");
const ExpressError = require("../util/expressError.js");
const review = require("../models/review.js");
const Listing = require("../models/listing");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js")

const reviewController = require("../controllers/review.js");



//Reviews
//post
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

//delete
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,
    wrapAsync(reviewController.destroyReview));

module.exports=router;