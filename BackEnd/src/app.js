import express from "express";
import cookieParser from "cookie-parser";

import userRouter from "./routes/user.routes.js";
import albumRouter from "./routes/album.routes.js";
import songRouter from "./routes/song.routes.js";
import mediaRouter from "./routes/media.routes.js";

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
app.use("/api/song", songRouter);
app.use("/api/album", albumRouter);
app.use("/api/media", mediaRouter);

export default app;
