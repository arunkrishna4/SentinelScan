// Extracts hostname, IP address, and latency from Nmap output.
function parseHost(lines) {

    let hostname = "";
    let ip = "";
    let latency = "";

    // loop through lines
    for (const line of lines) {
        if (line.startsWith("Nmap scan report for")) {
            const parts = line.split("Nmap scan report for");
            const target = parts[1].trim();
            if (target.includes("(")) {
                hostname = target.split("(")[0].trim();
                ip = target.split("(")[1].replace(")", "");
            } else {
                ip = target;
            }
        }
        if (line.startsWith("Host is up")) {
            latency = line
                .replace("Host is up", "")
                .trim()
                .replace("(", "")
                .replace(")", "")
                .replace(" latency", "");
        }
        if (hostname && ip && latency) {
            break;
        }
    }
    return {
        hostname,
        ip,
        latency
    };

}
// Builds scan statistics using parsed ports and summary lines.
function parseSummary(lines, ports) {
    let closedPorts = 0;
    let openPorts = 0;
    let filteredPorts = 0;

    for (const line of lines) {
        if (line.startsWith("Not shown: ")) {
            const parts = line.split(/\s+/);
            closedPorts = Number(parts[2]);
            break;
        }
    }
    for (const port of ports) {
        if (port.state === "open") {
            openPorts++;
        }
        if (port.state === "filtered") {
            filteredPorts++;
        }
    }
    const totalPorts = openPorts + closedPorts + filteredPorts;


    return {
        totalPorts,
        openPorts,
        closedPorts,
        filteredPorts,
    }
}
// Extracts all scanned ports and their states.
function parsePorts(lines) {
    const ports = [];

    let readingPorts = false;

    for (const line of lines) {

        if (line.startsWith("PORT")) {
            readingPorts = true;
            continue;
        }

        if (readingPorts) {

            if (line.trim() === "") {
                break;
            }

            const parts = line.trim().split(/\s+/);

            const [portProtocol, state, ...serviceParts] = parts;
            const service = serviceParts.join(" ");

            const [port, protocol] = portProtocol.split("/");

            ports.push({
                port: Number(port),
                protocol,
                state,
                service
            });

        }

    }

    return ports;
}

// Parses the complete Nmap output into a structured object.
function parseNmapOutput(rawOutput) {
    const lines = rawOutput.split("\n");

    const host = parseHost(lines);

    const ports = parsePorts(lines);

    const summary = parseSummary(lines, ports);

    return {
        host,
        summary,
        ports
    };
}

module.exports = {
    parseNmapOutput
};