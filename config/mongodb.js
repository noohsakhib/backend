import mongoose from "mongoose";
import dns from "dns";

// Set DNS servers to Google's public DNS to resolve MongoDB Atlas SRV records.
// This resolves the ECONNREFUSED _mongodb._tcp DNS lookup issue on some ISP / local networks.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log("Database Connected successfully");
  });

  try {
    await mongoose.connect(process.env.MONGODB_URI);
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

export default connectDB;
