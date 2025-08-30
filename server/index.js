import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./config/config.js";
import bookRoute from "./route/bookRoute.js";
import userRoute from "./route/userRoute.js";
//dotenv
dotenv.config();
//rest object
const app = express();

//connect Database
connectDb();

//middleware
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

//route

app.use("/api/", bookRoute);
app.use("/api/", userRoute);

//port
const PORT = process.env.PORT || 8000;

//listen
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
