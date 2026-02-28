import env from "dotenv";
import { connectDb } from "./config/db.js";
import app from "./app.js";

env.config({ path: ".env" });

connectDb();

app.listen(process.env.PORT || 3000, () => {
  console.log("server ishladi");
});
