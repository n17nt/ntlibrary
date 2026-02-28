import mongoose from "mongoose";

const studentsSchema = new mongoose.Schema(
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
      index: true,
      min: 18,
      max: 77,
    },
    number: {
      type: Number,
      required: true,
      unique: true,
      min: 17,
    },
    birthyear: Number,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

studentsSchema.index("number", { unique: true });

studentsSchema
  .virtual("fullName")
  .get(function () {
    return this.first_name + " " + this.last_name;
  })
  .set(function (data) {
    console.log(data);
    data = data.split(" ");
    this.first_name = data[0];
    this.last_name = data[1];
    return this;
  });

studentsSchema.pre("save", function () {
  console.log(this);
  this.birthyear = new Date().getFullYear() - this.age;
  return this;
});

studentsSchema.post("find", function (data) {
  console.log(data.length);
});

export default mongoose.model("student", studentsSchema);
