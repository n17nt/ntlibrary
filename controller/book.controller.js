import staffModel from "../models/book.model.js";

let createStaff = async (req, res, next) => {
  try {
    // let { phone, email, name, age } = req.body;
    let book = new staffModel({
      ...req.body,
    });
    await book.save();
    res.status(200).json({
      status: "Success",
      message: "Hammasi joyida",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

let getStaff = async (req, res, next) => {
  try {
    // let { phone, email, name, age } = req.body;
    let book = await staffModel.find().populate("author_id");
    res.status(200).json({
      status: "Success",
      message: "Hammasi joyida",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};
export { createStaff, getStaff };
