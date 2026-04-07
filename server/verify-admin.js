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
    const adminEmail = ADMIN_EMAIL;
    const newPassword = ADMIN_PASSWORD;

    let admin = await Admin.findOne({ email: adminEmail });

    if (!admin) {
      console.log(`Admin not found. Creating new admin with email: ${adminEmail}`);
      admin = new Admin({ email: adminEmail, password: newPassword });
      await admin.save();
      console.log("Admin created successfully.");
    } else {
      console.log(`Admin found: ${admin.email}. Resetting password to ensure it matches.`);
      admin.password = newPassword;
      await admin.save();
      console.log("Password reset successfully.");
    }

    process.exit(0);
  })
  .catch((err) => {
    console.error("Database connection error:", err);
    process.exit(1);
  });
