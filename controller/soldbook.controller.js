import soldBooksModel from "../models/soldBooks.model.js";

let createStaff = async (req, res, next) => {
  try {
    // let { phone, email, name, age } = req.body;
    let book = new soldBooksModel({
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
    let book = await soldBooksModel.find();
    res.status(200).json({
      status: "Success",
      message: "Hammasi joyida",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};
let getsoldBooksWithPopulate = async (req, res, next) => {
  try {
    // let { phone, email, name, age } = req.body;
    let book = await soldBooksModel.find().populate([
      {
        path: "book_id",
        select: "name price author_id",
        populate: {
          path: "author_id",
          //   select: "-books",
        },
      },
      {
        path: "student_id",
        select: "first_name last_name",
      },
    ]);
    //   .select("-book_id._id");
    res.status(200).json({
      status: "Success",
      message: "Hammasi joyida",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};
export { createStaff, getStaff, getsoldBooksWithPopulate };
