import express from "express";
import profileRoutes from "./routes/profile.routes";

const app = express();
app.use(express.json());

// Routes
app.use("/profiles", profileRoutes);

export default app;
