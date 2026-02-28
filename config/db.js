import mongoose from "mongoose";

const connectDb = () => {
  try {
    mongoose
      .connect(
        process.env.DB_URL.replace("<db_password>", process.env.DB_PASSWORD),
        {
          autoIndex: true, // e
        },
      )
      .then(() => {
        console.log("DB connected...");
      })
      .catch((err) => {
        throw err;
      });
  } catch (error) {
    throw error;
  }
};

export { connectDb };
