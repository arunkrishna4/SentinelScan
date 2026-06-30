const express = require("express");

const indexRoutes = require("./routes/index.routes");
const healthRoutes = require("./routes/health.routes");
const scanRoutes = require("./routes/scan.routes");

const app = express();
app.use(express.json());

app.use("/", indexRoutes);

app.use("/api/health", healthRoutes);

app.use("/api/scan", scanRoutes);

module.exports = app;