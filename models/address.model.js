import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    country: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    street: {
      type: String,
    },
    home: {
      type: String,
    },
    number: {
      type: Number,
      min: 10,
    },
    staff_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "staff",
      //   required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

export default mongoose.model("address", addressSchema);
