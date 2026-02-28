import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    isSoft: {
      type: Boolean,
      required: true,
    },
    price: {
      type: Number,
    },
    genre: {
      type: String,
      minLength: 2,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

bookSchema.virtual("author_id", {
  ref: "author",
  localField: "_id",
  foreignField: "books",
  justOne: true,
});

export default mongoose.model("book", bookSchema);
