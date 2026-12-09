
import express from "express";
import HttpError from "../middleware/HttpError.js";

const app = express();

app.use(express.json());

// Car List
const carList = [
  { id: 1, name: "BMW", color: "white" },
  { id: 2, name: "Defender", color: "black" },
];

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("hello from server 1");
});

// READ - Get all cars
app.get("/carslist", (req, res, next) => {
  try {
    if (carList.length === 0) {
      return res.status(200).json({
        success: true,
        message: "no car data found",
      });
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

// CREATE - Add new car
app.post("/add", (req, res, next) => {
  try {
    const { name, color } = req.body;

    if (!name || !color) {
      return next(
        new HttpError("name and color are required", 400)
      );
    }

    const newCar = {
      id: Date.now(),
      name,
      color,
    };

    carList.push(newCar);

    res.status(201).json({
      success: true,
      message: "new car added successfully",
      newCar,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// READ - Get car through ID
app.get("/cars/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    const car = carList.find((f) => f.id === Number(id));

    if (!car) {
      return next(new HttpError("car data not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "car data found successfully",
      car,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// UPDATE - PUT (Update complete car data)
app.put("/update/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, color } = req.body;

    const index = carList.findIndex(
      (f) => f.id === Number(id)
    );

    if (index === -1) {
      return next(new HttpError("car data not found", 404));
    }

    if (!name || !color) {
      return next(
        new HttpError("name and color are required for PUT", 400)
      );
    }

    carList[index] = {
      id: Number(id),
      name,
      color,
    };

    res.status(200).json({
      success: true,
      message: "car data updated successfully using PUT",
      car: carList[index],
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// UPDATE - PATCH (Update partial car data)
app.patch("/edit/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, color } = req.body;

    const index = carList.findIndex(
      (f) => f.id === Number(id)
    );

    if (index === -1) {
      return next(new HttpError("car data not found", 404));
    }

    if (name === undefined && color === undefined) {
      return next(
        new HttpError("provide name or color to update", 400)
      );
    }

    if (name !== undefined) {
      carList[index].name = name;
    }

    if (color !== undefined) {
      carList[index].color = color;
    }

    res.status(200).json({
      success: true,
      message: "car data updated successfully using PATCH",
      car: carList[index],
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// DELETE - Delete car through ID
app.delete("/delete/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    const index = carList.findIndex(
      (f) => f.id === Number(id)
    );

    if (index === -1) {
      return next(new HttpError("car data not found", 404));
    }

    const deletedCar = carList.splice(index, 1);

    res.status(200).json({
      success: true,
      message: "car data deleted successfully",
      deletedCar: deletedCar[0],
      total: carList.length,
    });
  } catch (error) {
    next(new HttpError(error.message, 500));
  }
});

// UNDEFINED ROUTE
app.use((req, res, next) => {
  next(new HttpError("requested route is not found", 404));
});

// CENTRALIZED ERROR HANDLING
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || "internal server error",
  });
});

// SERVER
const port = 4000;

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`server is running on port ${port}`);
});
