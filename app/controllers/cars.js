let CarModel = require('../models/cars');

module.exports.getCar = async function (req, res, next) {
  try {
    // Router uses :carId for GET one
    let car = await CarModel.findOne({ _id: req.params.carId });

    if (!car) {
      res.status(404);
      return res.json({
        success: false,
        message: "Car not found."
      });
    }

    res.status(200);
    return res.json({
      success: true,
      message: "Car retrieved successfully.",
      data: car
    });

  } catch (error) {
    console.log(error);
    next(error);
  }
};

module.exports.create = async function (req, res, next) {
  try {
    // Get input from the request
    let car = req.body;

    // Insert into the DB
    let result = await CarModel.create(car);
    console.log("Result: " + result);

    // Set the response status
    res.status(200);
    // Send a response
    res.json({
      success: true,
      message: "Car created successfully.",
      data: result
    });

  } catch (error) {
    console.log(error);
    next(error);
  }
};

module.exports.getAll = async function (req, res, next) {
  try {
    // Get all from the DB.
    let list = await CarModel.find({});

    // Set the response status
    res.status(200);
    // Send a response
    res.json({
      success: true,
      message: "Car list retrieved successfully.",
      data: list
    });

  } catch (error) {
    console.log(error);
    next(error);
  }
};

module.exports.update = async function (req, res, next) {
  try {
    // We will update using the data coming from req.body
    // Router uses :id for PUT
    let result = await CarModel.updateOne(
      { _id: req.params.id },  // filter (which car)
      req.body                 // update (what fields)
    );

    console.log("Result: " + result);

    // Handle the result: send a response.
    if (result.modifiedCount > 0) {
      res.status(200);
      return res.json({
        success: true,
        message: "Car updated successfully."
      });
    } else {
      // could be: car not found OR the same values were sent
      res.status(404);
      return res.json({
        success: false,
        message: "Car not updated. Are you sure it exists?"
      });
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
};

module.exports.remove = async function (req, res, next) {
  try {
    // Router uses :id for DELETE
    let result = await CarModel.deleteOne({ _id: req.params.id });
    console.log("Result: " + result);

    // Handle the result and send a response
    if (result.deletedCount > 0) {
      res.status(200);
      return res.json({
        success: true,
        message: "Car deleted successfully."
      });
    } else {
      res.status(404);
      return res.json({
        success: false,
        message: "Car not deleted. Are you sure it exists?"
      });
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
};