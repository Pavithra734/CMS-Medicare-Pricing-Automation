const express = require("express");

const router = express.Router();

const importController =
    require("../controllers/importController");


// Clinical + Physician Automation
router.post(
    "/import/clinical",
    importController.clinicalAutomation
);


// DME Automation
router.post(
    "/import/dme",
    importController.dmeAutomation
);


// Anesthesia Automation
router.post(
    "/import/anesthesia",
    importController.anesthesiaAutomation
);


module.exports = router;