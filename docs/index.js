import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/user.routes.js";

const app = express();

// Enable JSON parsing
app.use(express.json());

// Routes
app.use("/users", userRouter);

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/kalvi_users")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(3000, () => console.log("Server running on port 3000"));
