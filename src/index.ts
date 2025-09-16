import express from "express";
import healthRouter from "./routers/healthRouter";
import userRouter from "./routers/userRouter";

const app = express();

app.use("/", healthRouter);
app.use("/", userRouter);

// Export as Google Cloud Function handler
export const handler = app;
