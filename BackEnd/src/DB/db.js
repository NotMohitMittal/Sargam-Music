import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_URI);
    console.log("Database connected");
  } catch (error) {
    console.log("Database connection failure", error.message);
    process.exit(1);
  }
};

export default connectDB;
