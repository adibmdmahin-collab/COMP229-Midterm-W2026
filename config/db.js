require('dotenv').config();
const mongoose = require('mongoose');

// Read from .env instead of hard-coding
const ConnectionString = process.env.CONNECTION_STRING;

const clientOptions = { 
  serverApi: { 
    version: '1', 
    strict: true, 
    deprecationErrors: true 
  } 
};

module.exports = async function () {
  try {
    // Connect to MongoDB Atlas
    await mongoose.connect(ConnectionString, clientOptions);

    // Optional ping check (safe to keep)
    await mongoose.connection.db.admin().command({ ping: 1 });

    console.log("==== Backend successfully connected to MongoDB!");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // stop app if DB fails
  }
};