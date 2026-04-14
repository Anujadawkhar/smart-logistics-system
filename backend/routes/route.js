const express = require("express");
const router = express.Router();

// IMPORT CONTROLLER
const { getShortestPath } = require("../controllers/routeController");

// USE CONTROLLER
router.post("/shortest-path", getShortestPath);

module.exports = router;