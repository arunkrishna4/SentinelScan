const { getUserScans } = require("../repositories/scan.repository");

async function getDashboardData(userId) {

    const scans = await getUserScans(userId);

    // Initialize counters
    let totalScans = 0;
    let criticalHosts = 0;
    let openPorts = 0;
    let totalRiskScore = 0;

    // Loop through scans
    for (const scan of scans) {
        totalScans++;
        if (scan.risk?.severity === "Critical") {
            criticalHosts++;
        }

        openPorts += scan.summary.openPorts;
        totalRiskScore += scan.risk?.score ?? 0;
    }

    const averageRiskScore =
        totalScans === 0
            ? 0
            : Math.round(totalRiskScore / totalScans);

    // Return dashboard object
    return {
        totalScans,
        criticalHosts,
        openPorts,
        averageRiskScore
    };

}

module.exports = {
    getDashboardData
};