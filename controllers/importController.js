const downloadFile = require("../services/downloadService");
const unzipFile = require("../services/unzipService");
const readExcelFiles = require("../services/excelService");
const sendEmail = require("../services/email");
const runSQL = require("../services/sqlService");

const files = require("../config/filesConfig");


async function processAutomation(
    automationName,
    fileNames,
    sqlFile,
    tableName
) {

    const processedFiles = [];


    // Download and extract required files
    for (const file of files) {

        if (!fileNames.includes(file.name)) {
            continue;
        }

        console.log(`Downloading ${file.name}...`);

        const zip =
            await downloadFile(
                file.url,
                file.fileName
            );

        console.log(`Extracting ${file.name}...`);

        const folder =
            await unzipFile(zip);

        console.log(`Reading ${file.name}...`);

        await readExcelFiles(folder);

        processedFiles.push(file.name);
    }


    // Run SQL
    console.log(`Running ${sqlFile}...`);

    const sqlResult =
        await runSQL(
            sqlFile,
            tableName
        );


    console.log(
        `Processed table: ${sqlResult.table}`
    );


    // Send success email
    console.log("Sending success email...");

    await sendEmail(
        "pavithrareddymekala@gmail.com",
        automationName,
        "SUCCESS",
        processedFiles,
        sqlResult
    );


    return {

        automation: automationName,

        status: "SUCCESS",

        processedFiles,

        table: sqlResult.table,

        queryOutput: sqlResult.queryOutput

    };
}


/* =====================================================
   CLINICAL + PHYSICIAN AUTOMATION
   ===================================================== */

exports.clinicalAutomation = async (req, res) => {

    try {

        const result =
            await processAutomation(
                "Clinical + Physician Automation",
                ["CLFS", "PFS"],
                "clinical.sql",
                "clfs"
            );


        res.json({

            message:
                "Clinical + Physician Automation completed successfully.",

            ...result

        });


    } catch (err) {

        console.error(err);

        // Always send failure email
        try {

            await sendEmail(
                "pavithrareddymekala@gmail.com",
                "Clinical + Physician Automation",
                "FAILED",
                ["CLFS", "PFS"],
                {
                    table: "clfs",
                    queryOutput: err.message
                }
            );

        } catch (emailError) {

            console.error(
                "Failure email error:",
                emailError
            );

        }


        res.status(500).json({

            message:
                "Clinical + Physician Automation failed.",

            error: err.message

        });

    }

};


/* =====================================================
   DME AUTOMATION
   ===================================================== */

exports.dmeAutomation = async (req, res) => {

    try {

        const result =
            await processAutomation(
                "DME Automation",
                ["DME"],
                "dme.sql",
                "dmepos"
            );


        res.json({

            message:
                "DME Automation completed successfully.",

            ...result

        });


    } catch (err) {

        console.error(err);

        try {

            await sendEmail(
                "pavithrareddymekala@gmail.com",
                "DME Automation",
                "FAILED",
                ["DME"],
                {
                    table: "dmepos",
                    queryOutput: err.message
                }
            );

        } catch (emailError) {

            console.error(
                "Failure email error:",
                emailError
            );

        }


        res.status(500).json({

            message:
                "DME Automation failed.",

            error: err.message

        });

    }

};


/* =====================================================
   ANESTHESIA AUTOMATION
   ===================================================== */

exports.anesthesiaAutomation = async (req, res) => {

    try {

        const result =
            await processAutomation(
                "Anesthesia Automation",
                ["ANESTHESIA"],
                "anesthesia.sql",
                "anesthesia"
            );


        res.json({

            message:
                "Anesthesia Automation completed successfully.",

            ...result

        });


    } catch (err) {

        console.error(err);

        try {

            await sendEmail(
                "pavithrareddymekala@gmail.com",
                "Anesthesia Automation",
                "FAILED",
                ["ANESTHESIA"],
                {
                    table: "anesthesia",
                    queryOutput: err.message
                }
            );

        } catch (emailError) {

            console.error(
                "Failure email error:",
                emailError
            );

        }


        res.status(500).json({

            message:
                "Anesthesia Automation failed.",

            error: err.message

        });

    }

};