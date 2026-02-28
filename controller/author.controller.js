import staffModel from "../models/author.model.js";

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
    let book = await staffModel.find().populate("books");
    res.status(200).json({
      status: "Success",
      message: "Hammasi joyida",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};
let getStaffById = async (req, res, next) => {
  try {
    // let { phone, email, name, age } = req.body;
    let book = await staffModel.findById(req.params.id).populate("books");
    res.status(200).json({
      status: "Success",
      message: "Hammasi joyida",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};
export { createStaff, getStaff, getStaffById };
