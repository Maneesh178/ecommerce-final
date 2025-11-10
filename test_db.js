const mongoose = require("mongoose");

const uri = "mongodb+srv://tma22ise_db_user:EBVTvmHkdOSOH3zG@cluster0.tdiaucr.mongodb.net/ecommerce?retryWrites=true&w=majority";

mongoose.connect(uri)
  .then(() => {
    console.log("✅ Connected to MongoDB successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Connection failed:", err);
    process.exit(1);
  });
