const mongoose = require("mongoose");
const schema = mongoose.Schema;

const listingSchema = new schema({
    title:{
        type: String,
        required: true,
    },
    description: String,
    image:{
      url: String,
      filename: String,
    },
    price: Number,
    location: String,
    country: String,
    reviews: [
        {
          type:schema.Types.ObjectId,
          ref: "Review",
        },
    ],
    owner:
        {
          type:schema.Types.ObjectId,
          ref: "User",
        }, 
    geometry: {
      type: {
        type: String,
        enum: ['Point'],
        required: true
      },
      coordinates: {
        type: [Number],
        required: true
      },
    },
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;