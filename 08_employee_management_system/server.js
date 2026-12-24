import express from "express";
import dotenv from "dotenv";

import HttpError from "./middleware/HttpError.js";
import connectDB from "./config/connectDB.js";
import empRouter from "./routes/emp.route.js";

dotenv.config({ path: "./.env" });

const app = express();

app.use(express.json());

app.use("/emp", empRouter);

app.get("/", (req, res, next) => {
  res.json("hello from server");
});

app.use((req, res, next) => {
  return next(new HttpError(404, "requested route found"));
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res
    .status(error.statusCode || 500)
    .json({ error: error.message || "internal server error" });
});

const port = 5000;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      throw new Error("failed to connect DB");
    }

    app.listen(port, (err) => {
      if (err) {
        return err;
      }

      console.log(`server is running on port ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
}

startServer();
