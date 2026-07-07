const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing");

  // in init/index.js
  const MONGO_URL = process.env.ATLASDB_URL;
  require("dotenv").config(); // at top, before using process.env
main()
  .then(() => {
    console.log("Connected to database");
  })
  .catch(console.log);

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});

  const ownerId = new mongoose.Types.ObjectId("69541ca6662fad4894ed51a1");

  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: ownerId, // ✅ REAL ObjectId
  }));

  await Listing.insertMany(initData.data);
  console.log("Data was initialized");
};

initDB();
