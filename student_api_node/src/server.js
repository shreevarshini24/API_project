require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");


const connectDB = require("./config/db");

const aiRoutes = require("./routes/ai.routes");
const studentRoutes = require("./routes/students.routes");
const authRoutes = require("./routes/auth.routes");



const { requestLogger } = require("./middlewares/logger.middleware");
const { error_handler } = require("./middlewares/error_handler.middleware");


const app = express();
const PORT = process.env.PORT || 3000 ;


connectDB();


app.use(helmet());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
  })
);


app.use(express.json());
app.use(requestLogger);


// Home Path
app.get("/", (req, res) => {
  res.json({ success: true, message: "Student API is running." });
});

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

app.use("/api", aiRoutes);
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found."
  });
});


app.use(error_handler);


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});