import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    first_name: {
      type: String,
      required: true,
    },
    last_name: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      min: 18,
      max: 77,
    },
    salary: {
      type: Number,
      min: 10,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

staffSchema.virtual("addres", {
  ref: "address",
  localField: "_id",
  foreignField: "staff_id",
  justOne: true,
});

export default mongoose.model("staff", staffSchema);
