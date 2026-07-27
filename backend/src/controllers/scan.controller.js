const { startScanService, getUserScansService } = require("../services/scan.service");
const { getDashboardData } = require("../services/dashboard.service");

const startScan = async (req, res) => {

    console.log("Request received");

    try {

        const { target, profile, authorized } = req.body;

        const userId = req.user.uid;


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
        const result = await startScanService(userId, target, profile);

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

const getUserScans = async (req, res) => {
    try {
        const userId = req.user.uid;
        const scans = await getUserScansService(userId);
        return res.status(200).json({
            success: true,
            data: scans
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getDashboard = async (req, res) => {
    try {

        // Get userId
        const userId = req.user.uid;

        // Call dashboard service
        const dashboardData = await getDashboardData(userId);

        // Return success response
        return res.status(200).json({
            success: true,
            data: dashboardData
        });

    } catch (error) {
        // Return 500 response
        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = { startScan, getUserScans, getDashboard };