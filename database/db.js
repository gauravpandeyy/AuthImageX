const mongoose = require("mongoose");

const connectDB = async function () {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("mongodb successfully connected");
  } catch (error) {
    console.error("Mongodb connection failed");
    process.exit(1);
  }
};

module.exports = connectDB;
