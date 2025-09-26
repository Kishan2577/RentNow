import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import process from "process";

dotenv.config();

const PORT = process.env.PORT || 4000;
const NODE_ENV = process.env.NODE_ENV || "development";

const server = app.listen(PORT, async () => {
  try {
    await connectDB();
    console.log(`Server running in ${NODE_ENV} mode on port ${PORT}`);
  } catch (err) {
    console.log("Failed to connect to DB", err);
    process.exit(1);
  }
});


