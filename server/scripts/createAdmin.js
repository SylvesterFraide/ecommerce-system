require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME || "Admin";

    if (!email || !password || password.length < 8) {
      throw new Error(
        "Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 8 characters"
      );
    }

    const hashedPassword = await bcrypt.hash(password, 8);

    const admin = await User.findOneAndUpdate(
      { email },
      {
        $set: {
          name,
          password: hashedPassword,
          role: "admin"
        },
        $setOnInsert: { email }
      },
      { new: true, upsert: true, runValidators: true }
    );

    console.log(`Admin account ready: ${admin.email}`);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();