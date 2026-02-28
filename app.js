import staffRouter from "./routes/staff.route.js";
import addressRouter from "./routes/addres.route.js";
import bookRouter from "./routes/book.routes.js";
import authorRouter from "./routes/author.route.js";
import studentRouter from "./routes/student.route.js";
import soldBooksRouter from "./routes/soldbooks.route.js";
import express from "express";
const app = express();

app.use(express.json());

app.use("/api/v1/staff", staffRouter);
app.use("/api/v1/addres", addressRouter);
app.use("/api/v1/book", bookRouter);
app.use("/api/v1/author", authorRouter);
app.use("/api/v1/student", studentRouter);
app.use("/api/v1/soldbooks", soldBooksRouter);

app.get("/", (req, res, next) => {
  res.status(200).json({
    status: "Success",
    message: "Hammasi joyida",
  });
});

export default app;
