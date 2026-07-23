import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/database.js";
import websiteRoutes from "./routes/websiteRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
dotenv.config();

await connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});

app.use( "/api/websites", websiteRoutes );

app.use( "/api/events", eventRoutes );