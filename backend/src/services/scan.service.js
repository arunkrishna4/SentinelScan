async function startScanService(target, profile) {

    return {
        status: "Pending",
        target: target,
        profile: profile,
    };

}

module.exports = { startScanService };