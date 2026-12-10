
import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
// import dns from "node:dns";

// // Use working ISP DNS
// dns.setServers(["180.233.120.15"]);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 5000;

// Validate MongoDB URI
if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is missing from .env");
  process.exit(1);
}

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://npgctechfest6.vercel.app"
  ],
  credentials: true
}));

app.use(express.json());

// Routes
import registrationRoutes from "./routes/registrationRoutes.js";

app.use("/api/registration", registrationRoutes);

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
