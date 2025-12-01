import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./database/config/config.js";
import authRouter from "./modules/v1/Auth/Router/authRouter.js";
import profileRouter from "./modules/v1/Product/Router/productRouter.js";
import orderRouter from "./modules/v1/Order/Router/orderRouter.js";

dotenv.config(); // MUST be first

const app = express();
app.use(express.json());
app.use(cors());

// Connect Database
connectDB();

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/profile", profileRouter);
app.use("/api/v1/profile", orderRouter);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log("Server running on port", port));
