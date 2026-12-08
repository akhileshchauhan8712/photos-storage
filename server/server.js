import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import mediaRouter from "./routes/mediaRoutes.js";
import albumRouter from "./routes/albumRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));

// Connect Databse
connectDB();

// API Routes
app.get("/", (req, res) => res.send("Server is live"));
app.use("/api/auth", authRouter);
app.use("/api/media", mediaRouter);
app.use("/api/albums", albumRouter);

app.use((error, req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: error.message || "Interval Server Error!" });
});

const port = process.env.PORT || 8000;
app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
