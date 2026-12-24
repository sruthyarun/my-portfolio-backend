
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

require("dotenv").config();

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =====================================
// CREATE UPLOADS FOLDER
// =====================================

const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Make uploaded images accessible
app.use("/uploads", express.static(uploadDir));

// =====================================
// MONGODB CONNECTION
// =====================================

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((err) => {
        console.log("MongoDB Connection Error:", err.message);
    });

// =====================================
// DEFAULT ROUTE
// =====================================

app.get("/", (req, res) => {
    res.send("Project Management API is Running");
});

// =====================================
// PORTFOLIO ROUTES
// =====================================

const PortfolioRoutes = require("./routes/portfolioRoutes");

app.use("/api/portfolio", PortfolioRoutes);

// =====================================
// SERVER
// =====================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
