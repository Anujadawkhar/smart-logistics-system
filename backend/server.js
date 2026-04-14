const express = require("express");
const cors = require("cors");

const app = express();

// IMPORT ROUTES
const route = require("./routes/route");

// Middleware
app.use(cors());
app.use(express.json());

// USE ROUTES
app.use("/api", route);

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});