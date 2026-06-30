const { startscan } = require("../services/scan.service");

const scancontroller = (req, res) => {

    const { target } = req.body;

    const result = startscan(target);

    res.json(result);

}

module.exports = { scancontroller };