import express from "express";
import healthRouter from "./routers/healthRouter";

import userRouter from "./routers/userRouter";

const app = express();
const port = process.env.PORT || 8080;

app.use("/", healthRouter);
app.use("/", userRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
