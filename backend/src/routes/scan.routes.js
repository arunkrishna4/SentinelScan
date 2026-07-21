const express = require("express");

const controller = require("../controllers/scan.controller");

const router = express.Router();

router.post("/", controller.startScan);

module.exports = router;