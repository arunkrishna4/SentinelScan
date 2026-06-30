const healthController = (req, res) => {
    res.json({
        "success": true,
        "status": "OK",
        "application": "SentinelScan",
        "version": "1.0.0",
        "timestamp": new Date().toISOString()
    })
}

module.exports = { healthController };