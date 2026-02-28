import mongoose, { Mongoose } from "mongoose";

const soldBooksSchema = new mongoose.Schema(
  {
    book_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "book",
    },
    student_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "student",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);
soldBooksSchema.index("student_book_index", {
  student_id: 1,
  book_id: 1,
});

export default mongoose.model("sold_book", soldBooksSchema);
