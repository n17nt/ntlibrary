import staffModel from "../models/staff.model.js";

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
    // let book = await staffModel.find();
    // //   // .select({
    // //   //   name: 1,
    // //   //   age: 1,
    // //   // });
    // //   .select("-name -age");
    // res.status(200).json({
    //   status: "Success",
    //   message: "Hammasi joyida",
    //   data: book,

    staffModel
      .find()
      .populate({ path: "addres" })
      .exec()
      .then((data) => {
        console.log(data);
        res.status(200).json({
          status: "Success",
          message: "Hammasi joyida",
          data: data,
        });
      });
  } catch (error) {
    next(error);
  }
};
export { createStaff, getStaff };
