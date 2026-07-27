const { runNmapScan } = require("./nmap.service");
const { saveScan, getUserScans } = require("../repositories/scan.repository");
const { parseNmapOutput } = require("./parser.service");
const { calculateRisk } = require("./risk.service");

async function startScanService(userId, target, profile) {

    //running the nmap scan 
    const rawOutput = await runNmapScan(target, profile);

    //parsing the output
    const parsed = parseNmapOutput(rawOutput);

    //calculating the risk
    const risk = calculateRisk(parsed.ports);

    //creating the scan object to save in db
    const scanData = {
        userId,
        target,
        status: "Completed",
        ...parsed,
        risk,
        scan: {
            profile,
            createdAt: new Date()
        }
    };

    //saving the scan
    const scanId = await saveScan(scanData);


    return {
        id: scanId,
        ...scanData
    };

}


async function getUserScansService(userId) {
    return getUserScans(userId);
}

module.exports = { startScanService, getUserScansService };