const express = require("express");

const controller = require("../controllers/scan.contoller")

const router = express.Router();

router.post("/", controller.scancontroller);

module.exports = router; 