import mongoose from "mongoose";
import app from "./app";

const PORT = 3000;
// Change the following database connection string.
const MONGO_URI =
  "";

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("\x1b[32mDatabase_Connected\x1b[0m");

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("\x1b[31mFailed_To_Start_Server!\x1b[0m", error);
    process.exit(1);
  }
}

start();
