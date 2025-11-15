import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import authRoute from "./routes/authRoutes.js";
import userRoute from "./routes/userRoute.js";

const app = express();

import { connectDb } from "./utils/db.js";
connectDb();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);

export default app;
