import express from "express";
import HttpError from "../middleware/HttpError.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello from server 1");

  const carList = [
    { id: 1, name: "BMW", color: "white" },
    { id: 2, name: "defender", color: "black" },
  ];

  app.get("/carslist", (req, res, next) => {
    try {
      if (carList.length === 0) {
        res.status(200).json({ message: "no car data found" });
      }

      res.status(200).json({
        success: true,
        message: "car data found successfully",
        total: carList.length,
        carList,
      });
    } catch (error) {
      next(new HttpError(error.message, 500));
    }
  });

  // create

  //    400 bad request

  app.post("/add", (req, res, next) => {
    const { name, color } = req.body;

    if (name === undefined || color === undefined) {
      next(new HttpError("name and color data is requires", 400));
    }

    const newCar = {
      id: new Date.getTime(),
      name,
      color,
    };

    carList.push(newCar);

    res
      .status(202)
      .json({ success: true, message: "new car added successfully", newCar });
  });

  // undefine router

  app.use((req, res, next) => {
    next("requested route is not found", 400);
  });

  // centralize error

  app.use((error, req, res, next) => {
    if (res.headersSent) {
      next(error);
    }

    res
      .status(error.statusCode || 500)
      .json({ error: error.message || "internal server error" });
  });
});

const port = 4000;

app.listen(port, () => {
  if (err) {
    return console.log(err);
  }

  console.log(`server is running on port ${port}`);
});
