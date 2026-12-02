
import express from "express";
import cors from "cors";
import { checkAuth } from "./middleware/checkAuth.js";
import HttpError from "./middleware/HttpError.js";

const app = express();

// 1. application level

app.use(express.json());

// 2. route handling

// different url like (admin/about, admin/services) prefix access

const router = express.Router();

router.get("/about", (req, res) => {
  res.json("this is about page");
});

app.use(router);

// 3. undefined route handling

app.get("/admin", checkAuth, (req, res) => {
  res.json("admin page");
});

app.get("/", (req, res) => {
  res.json("hello from server");
});

// custom error

app.get("/profile", (req, res, next) => {
  return next(new HttpError("user not found", 404));
});

// 4. external handling

// install external packages allow external service access
// cross origin resource sharing

app.use(cors());

// 5. centralized error handling

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res
    .status(error.statusCode || 500)
    .json({ error: error.message || "internal server error" });
});

// 6. undefined route handling

app.use((req, res) => {
  res.status(404).json("request not found");
});

const port = 5001;

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`server is running on port ${port}`);
});
