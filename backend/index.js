import express from "express";
import mongoose from "mongoose";
import "dotenv/config";
import cors from "cors";
import newsRoutes from "./routes/news.route.js";

const app = express();

mongoose
   .connect(process.env.MONGO_URI)
   .then(() => console.log("MongoDB connected"))
   .catch((err) => console.log(err));

app.use(
   cors({
      origin: [process.env.FRONTEND_URL, "http://localhost:5173"],
      credentials: true,
      optionsSuccessStatus: 200,
      allowedHeaders: ["Content-Type", "Authorization"],
   }),
);

app.use("/api/news", newsRoutes);

app.listen(process.env.PORT, () => {
   console.log(`Server running on port ${process.env.PORT}`);
});
