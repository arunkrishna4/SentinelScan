const SERVICE_WEIGHTS = {
    telnet: 30,
    "microsoft-ds": 25,
    "ms-wbt-server": 20,
    ftp: 18,
    ssh: 10,
    http: 8,
    https: 5
};

const DEFAULT_WEIGHT = 12;

function calculateRisk(ports) {

    let score = 0;

    for (const port of ports) {

        if (port.state !== "open") {
            continue;
        }

        const weight =
            SERVICE_WEIGHTS[port.service] ?? DEFAULT_WEIGHT;

        score += weight;
        score += 2;
    }

    score = Math.min(score, 100);

    let severity;

    if (score >= 76) {
        severity = "Critical";
    } else if (score >= 51) {
        severity = "High";
    } else if (score >= 26) {
        severity = "Medium";
    } else {
        severity = "Low";
    }

    return {
        score,
        severity
    };
}

module.exports = {
    calculateRisk
};