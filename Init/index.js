// Init/index.js
const mongoose = require("mongoose");
const Listing = require("../models/listing");
const sampleListings = require("./data");

const MONGO_URL = "mongodb://127.0.0.1:27017/Wonderlust";

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Seed script DB connected");
}

main()
  .then(async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(sampleListings);
    console.log("Sample listings inserted");
    process.exit();
  })
  .catch((err) => console.log(err));
