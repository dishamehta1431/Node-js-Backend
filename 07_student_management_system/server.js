import express from "express";
import HttpError from "./middleware/HttpError.js";
import connectDB from "./config/connectDB.js";
import studentRoutes from "./routes/student.route.js";

const app = express();
app.use(express.json());

app.use("/student", studentRoutes);

app.get("/", (req, res, next) => {
  res.json("hello from server");
});

app.use((req, res, next) => {
  next(new HttpError("requested route not found", 404));
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res
    .status(error.statusCode || 500)
    .json({ error: error.message || "internal server error" });
});
const port = 2008;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      throw new Error("failed to connect DB");
    }
    app.listen(port, (err) => {
      if (err) {
        throw new Error(err);
      }
    });

    console.log(`server is running on port ${port}`);
  } catch (error) {
    console.log(error);
  }
}

startServer();
