const { startScanService } = require("../services/scan.service");

const startScan = async (req, res) => {

    console.log("Request received");

    try {

        const { target, profile, authorized } = req.body;

        console.log(target, profile, authorized);

        if (!target) {
            return res.status(400).json({
                success: false,
                message: "Target is required"
            });
        }

        if (!profile) {
            return res.status(400).json({
                success: false,
                message: "Profile is required"
            });
        }

        if (authorized !== true) {
            return res.status(400).json({
                success: false,
                message: "You must confirm authorization before scanning."
            });
        }

        // ✅ Call the service HERE
        const result = await startScanService(target, profile);

        // ✅ Send success response
        return res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = { startScan };