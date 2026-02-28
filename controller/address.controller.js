import addressModel from "../models/address.model.js";

let createStaff = async (req, res, next) => {
  try {
    // let { phone, email, name, age } = req.body;
    let book = new addressModel({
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
    // let book = await addressModel.find();
    // //   // .select({
    // //   //   name: 1,
    // //   //   age: 1,
    // //   // });
    // //   .select("-name -age");
    // res.status(200).json({
    //   status: "Success",
    //   message: "Hammasi joyida",
    //   data: book,

    addressModel
      .find()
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

let getAddreswithStaff = async (req, res, next) => {
  try {
    let addresss = await addressModel.find().populate("staff_id");
    return res.status(200).json({
      data: addresss,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
export { createStaff, getStaff, getAddreswithStaff };
