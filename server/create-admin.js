const mongoose = require("mongoose");
const Admin = require("./models/Admin");

require("dotenv").config();
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/portfolio_admin";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      console.error("ADMIN_EMAIL or ADMIN_PASSWORD not set in .env");
      process.exit(1);
    }
    const admin = new Admin({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
    });
    await admin.save();
    console.log("Admin created");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
