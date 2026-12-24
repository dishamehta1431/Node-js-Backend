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
      res.status(404).json({ message: "no task data found" });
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

// get data from id through

app.get("/task/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    const task = taskList.find((t) => t.id === Number(id));

    if (taskList.length == -1) {
      res.status(404).json({ message: "no task data found" });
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

// update using patch

app.patch("/updatetask", (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    const taskFound = taskList.find((t) => t.id === id);

    if (!taskFound) {
      next(new HttpError("task not found with this is", 404));
    }

    const { task, desc } = req.body;

    if (task && task.trim() !== "") {
      taskFound.task = task;
    }

    if (desc && desc.trim() !== "") {
      taskFound.desc = desc;
    }

    res.status(200).json({ message: "updated successfully...", taskFound });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// update using put

app.put("/update", (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const index = taskList.findIndex((t) => t.id === id);

    if (index === -1) {
      next(new HttpError("task not found with this index"));
    }

    const { task, desc } = req.body;

    taskList[index] = {
      id: taskList[index].id,
      task,
      desc,
    };

    const update = taskList[index];


    req.status(200).json({ message: "task updated successfully!!", update });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// delete operation

app.delete("/delete/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    const index = taskList.findIndex((t) => t.id === Number(id));

    if (index === -1) {
      res.status(404).json({ message: "no task data found" });
    }

    taskList.splice(index, 1);

    res.status(200).json({
      success: true,
      message: "task data deleted successfully",
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// / undefine routes

app.use((req, res, next) => {
  next("requested route is not found", 404);
});

// centralize error handling

app.use((error, req, res, next) => {
  console.log(error);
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
