const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const userRoutes = require("./ROUTES/userRoutes");
const bookRoutes = require("./ROUTES/bookRoutes");

const app = express();

// Middleware
app.use(express.json());

// Serve Static Files
app.use(express.static(path.join(__dirname, "PUBLIC")));

// Routes
app.use("/users", userRoutes);
app.use("/books", bookRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
.then(() => {
    console.log("✅ MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("❌ MongoDB Connection Error:", err);
});

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});