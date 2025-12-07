import express from 'express';
import dotenv from 'dotenv';    
import cookieParser from 'cookie-parser';
import cors from 'cors';    
import connectDB from './database/db.js';
import userRoute from './routes/user.route.js';
import courseRoute from './routes/course.route.js';
import mediaRoute from  './routes/media.route.js';


// Load environment variables

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ✅ Middleware setup (must come before routes)
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

// ✅ Routes
app.use("/api/v1/media",mediaRoute)
app.use("/api/v1/users", userRoute);
app.use("/api/v1/course", courseRoute);

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
