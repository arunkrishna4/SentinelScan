const { exec } = require("child_process");

const profiles = {
    quick: "-F",
    service: "-sV",
    os: "-O",
    full: "-A"
};

function runNmapScan(target, profile) {

    return new Promise((resolve, reject) => {

        const flags = profiles[profile];

        if (!flags) {
            return reject(new Error("Invalid scan profile."));
        }

        const command = `"C:\\Program Files (x86)\\Nmap\\nmap.exe" ${flags} ${target}`;

        console.log("Executing:", command);

        exec(command, (error, stdout, stderr) => {

            if (error) {
                return reject(error);
            }

            if (stderr) {
                console.log(stderr);
            }

            resolve(stdout);

        });

    });

}

module.exports = { runNmapScan };