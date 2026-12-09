import express from "express";
import cookieParser from "cookie-parser";

import userRouter from "./routes/user.router.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", userRouter);

export default app;
