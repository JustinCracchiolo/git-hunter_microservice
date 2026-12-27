import express from "express";
import dotenv from "dotenv";
import analyzeRoute from "./src/routes/analyze.js";
import healthRoute from "./src/routes/health.js";
import cors from "cors";
//-----------------------------------------------

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors({
  origin: "*",   // during development only
}));
//-----------------------------------------------
//Routes
//vercel routes
app.use("/api/analyze", analyzeRoute);
app.use("/api/health", healthRoute);
// routes for local clients/tests
app.use("/analyze", analyzeRoute);
app.use("/health", healthRoute);

export default app;