import mongoose from "mongoose";
import dotenv from "dotenv";

import { TokenStoreModel } from "./models/TokenStore";

async function seed() {
  try {
    await mongoose.connect(
        "mongodb+srv://mohdammadsalif_db_user:ZosXEvOtjtV7tL00@development.runj9ul.mongodb.net/pocTokenSystem?appName=Development"
    );
    console.log("\x1b[32mDatabase_Connected\x1b[0m");

    // Remove old data (optional but clean for POC)
    await TokenStoreModel.deleteMany({});
    console.log("Old data cleared");

    // Insert sample data
    const sample = await TokenStoreModel.create({
      ownerId: "123",
      profiles: [
        { profileId: "p1", token: "token-111" },
        { profileId: "p2", token: "token-222" },
        { profileId: "p3", token: "token-333" },
      ],
    });

    console.log("Seed data inserted:");
    console.log(sample);

    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
