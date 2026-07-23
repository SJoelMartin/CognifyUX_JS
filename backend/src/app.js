import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import websiteRoutes from "./routes/websiteRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use( "/api/auth", authRoutes );

app.use( "/api/websites", websiteRoutes );

app.get("/api/health", (req, res) => {
  res.json({
    message: "CognifyUX API Running"
  });
});

export default app;