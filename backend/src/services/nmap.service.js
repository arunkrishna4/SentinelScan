const { exec } = require("child_process");

function runNmap(target, profile) {

    return new Promise((resolve, reject) => {

        let command = "";

        switch (profile) {

            case "quick":
                command = `nmap -F ${target}`;
                break;

            case "full":
                command = `nmap -A ${target}`;
                break;

            default:
                command = `nmap ${target}`;
        }

        exec(command, (error, stdout, stderr) => {

            if (error) {
                return reject(error);
            }

            if (stderr) {
                return reject(new Error(stderr));
            }

            resolve(stdout);

        });

    });

}

module.exports = { runNmap };