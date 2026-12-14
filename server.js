
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

dotenv.config();

const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Frontend
app.use(express.static(path.join(__dirname, "public")));

// API Routes
app.use("/api/tasks", taskRoutes);

// Error Middleware
app.use(errorMiddleware);

// Start Server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log("MongoDB Connected Successfully");
            console.log(`Server running on port ${PORT}`);
            console.log(`Website: http://localhost:${PORT}`);
            console.log(`API: http://localhost:${PORT}/api/tasks`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
