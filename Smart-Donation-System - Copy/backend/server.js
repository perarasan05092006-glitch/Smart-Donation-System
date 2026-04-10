require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");


const authRoutes = require("./routes/authRoutes");
const foodRoutes = require("./routes/foodRoutes");

const app = express();



connectDB();



app.use(cors());
app.use(express.json());



app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);



app.get("/", (req, res) => {
  res.send("Smart Donation Backend Running");
});

const bloodRoutes = require("./routes/bloodRoutes");

app.use("/api/blood",bloodRoutes);
const donorRoutes = require("./routes/donorRoutes");

app.use("/api/donor",donorRoutes);
const dashboardRoutes = require("./routes/dashboardRoutes");
app.use("/api/dashboard",dashboardRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});