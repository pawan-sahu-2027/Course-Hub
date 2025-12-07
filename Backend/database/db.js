// import mongoose from "mongoose";    

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI, {
//             dbName: "learningPlatform"
//         });
//         console.log("MongoDB connected successfully");
//     } catch (error) {
//         console.error("MongoDB connection failed:", error);
//     }
//     }
//     export default connectDB;


import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "Learning_platform",
    });

    console.log("MongoDB connected:");
    console.log("Host:", conn.connection.host);
    console.log("DB Name:", conn.connection.name); // <--- CONFIRMATION
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
};

export default connectDB;
