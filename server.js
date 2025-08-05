import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
const app = express();
import morgan from "morgan";
import jobRouter from "./routers/jobRouter.js";
import mongoose from "mongoose";
import errorHandlingMiddleware from "./middleware/errorHandlingMiddleware.js";
import authRouter from "./routers/AuthRouter.js";
import { authenticateUser } from "./middleware/authmiddleware.js";
import cookieParser from "cookie-parser";
import userRouter from "./routers/userRouter.js";
import { dirname } from "path";
import { fileURLToPath } from "url";
import path from "path";
import cloudinary from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

app.use(express.json());
app.use(cookieParser());
app.get("/api/v1/test", (req, res) => {
  res.json({ msg: "test route" });
});

 const __dirname = dirname(fileURLToPath(import.meta.url));
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}
 app.use(express.static(path.resolve(__dirname, "./public")));
app.get("/", (req, res) => {
  res.send("hello world");
  console.log("Request received:", req);
}); 
app.use("/api/v1/users", authenticateUser, userRouter);
app.use("/api/v1/jobs", authenticateUser,jobRouter);
app.use("/api/v1/auth",authRouter);
// app.get('*',(req,res)=>{
//   res.send
// })
const port = process.env.PORT || 5100;
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");
    app.listen(port, () => {
      console.log(`server running on PORT ${port}....`);
    });
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
    process.exit(1);
  }
})();
app.use(errorHandlingMiddleware);