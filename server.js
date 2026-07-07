import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import adminRouter from "./routes/adminRoute.js";
import userRouter from "./routes/userRoute.js";
import doctorRouter from "./routes/doctorRoute.js";

// App Config
const app = express();
const port = process.env.PORT || 5000;

// Connect to Database and Cloudinary
connectDB();
connectCloudinary();

// Middlewares
app.use(express.json());
app.use(cors());

// Middleware to normalize URLs with trailing whitespace (fixes '/api/admin/dashboard ' issue)
app.use((req, res, next) => {
  try {
    const decodedUrl = decodeURI(req.url);
    const trimmedUrl = decodedUrl.replace(/\s+$/, "");
    if (trimmedUrl !== decodedUrl) {
      req.url = trimmedUrl;
    }
  } catch (err) {
    req.url = req.url.replace(/\s+$/, "");
  }
  next();
});

// API Endpoints
app.use("/api/admin", adminRouter);
app.use("/api/user", userRouter);
app.use("/api/doctors", doctorRouter);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(port, () => {
  console.log(`Server started on PORT : ${port}`);
});
