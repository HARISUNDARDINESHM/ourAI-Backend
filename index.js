import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

import admin from "./config/firebase.js";
import { errorHandler } from "./middleware/errorHandler.js";

import interviewRoutes from "./routes/interviewRoutes.js";
import learningRoutes from "./routes/learningRoutes.js";
import assessmentRoutes from "./routes/assessmentRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(limiter);
app.use(cors());
app.use(express.json());

app.use("/api/interview", interviewRoutes);
app.use("/api/learning", learningRoutes);
app.use("/api/assessment", assessmentRoutes);

app.get("/", (req, res) => {
  res.send("AuraLearn Pro API running 🚀");
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});