import express from "express";
import HttpError from "./middleware/HttpError.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello from server");
});

const taskList = [
  { id: 1, task: "learn new things", desc: "learn new things" },
  { id: 2, task: "express crud", desc: "express crud" },
];

app.get("/tasklist", (req, res, next) => {
  try {
    if (taskList.length === 0) {
      res.status(200).json({ message: "no task data found" });
    }

    res.status(200).json({
      success: true,
      message: "task data found successfully",
      total: taskList.length,
      taskList,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// create

app.post("/add", (req, res, next) => {
  const { task, desc } = req.body;

  if (task === undefined || desc === undefined) {
    next(new HttpError("task and description data is required ", 400));
  }

  const newtask = {
    id: new Date().getTime(),
    task,
    desc,
  };

  taskList.push(newtask);

  res
    .status(201)
    .json({ success: true, message: "new task added successfully", newtask });
});

// / undefine routes

app.use((req, res, next) => {
  next("requested route is not found", 404);
});

// centralize error handling

app.use((error, req, res, next) => {
    console.log(error)
  if (res.headersSent) {
    next(error);
  }

  res
    .status(error.statuCode || 500)
    .json({ error: error.message || "internal server error" });
});

const port = 3000;

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`server running on port ${port}`);
});
