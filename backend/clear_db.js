require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.log("No MONGODB_URI provided.");
    process.exit(1);
}

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log("Connected. Wiping database...");
    
    // Wipe everything in the current database
    await mongoose.connection.db.dropDatabase();
    
    console.log("Database wiped successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1);
  });
