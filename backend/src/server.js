import "dotenv/config";
import express from "express";
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import { connectDB, disConnectDB } from "./config/db.js";
import watchListRoutes from "./routes/watchListRoutes.js";

const app = express();
const PORT = 8000;

app.use(express.json());

connectDB();

const server = app.listen(PORT, () => {
  console.log("Server running on port:", PORT);
});

// body parsing middleware
app.on("unhandledRejection", async (err) => {
  console.error("Unhandled Rejection:", err);
  await disConnectDB();
  server.close(() => process.exit(1));
});

// process.on("uncaughtException", async (err) => {
//   console.error("Uncaught Exception:", err);
//   await disConnectDB();
//   server.close(() => process.exit(1));
// });
// console.log("SIGTERM received, shutting down gracefully");

// process.on("SIGTERM", async () => {
//   console.log("SIGTERM received, shutting down gracefully");
//   await disConnectDB();
//   server.close(() => process.exit(0));
// });

app.use(express.urlencoded({ extended: true }));

//api routes
app.use("/movies", movieRoutes);
app.use("/watchlist", watchListRoutes);
app.use("/auth", authRoutes);
app.use("/payment", paymentRoutes);

// process.on("unhandledRejection", async (err) => {
//   console.error("Unhandled Rejection:", err);
//   await disConnectDB();
//   server.close(() => process.exit(1));
// });

// process.on("uncaughtException", async (err) => {
//   console.error("Uncaught Exception:", err);
//   await disConnectDB();
//   server.close(() => process.exit(1));
// });
// console.log("SIGTERM received, shutting down gracefully");

// process.on("SIGTERM", async () => {
//   console.log("SIGTERM received, shutting down gracefully");
//   await disConnectDB();
//   server.close(() => process.exit(0));
// });
