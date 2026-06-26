const Dog = require("../models/Dog");
const asyncHandler = require("../middleware/asyncHandler");

const registerDog = asyncHandler(async (req, res) => {
  const dog = await Dog.create(req.body);

  res.status(201).json({
    message: "Dog registered successfully",
    dog,
  });
});

const getDogs = asyncHandler(async (req, res) => {
  const dogs = await Dog.find().sort({ createdAt: -1 });
  res.status(200).json(dogs);
});

module.exports = {
  registerDog,
  getDogs,
};
