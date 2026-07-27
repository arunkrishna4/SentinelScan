const express = require("express");

const controller = require("../controllers/scan.controller");
const { authMiddleware } = require("../middleware/auth.middleware");


const router = express.Router();

router.post("/", authMiddleware, controller.startScan);

router.get("/history", authMiddleware, controller.getUserScans);

router.get("/dashboard", authMiddleware, controller.getDashboard);

module.exports = router;