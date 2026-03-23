import "dotenv/config";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route";
import categoryRoutes from "./routes/category.route";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5173;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Finance Tracker API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
