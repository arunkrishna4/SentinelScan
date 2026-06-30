function startscan(target) {

    return {
        success: true,
        message: "Scan request received",
        target: target
    };

}

module.exports = { startscan };