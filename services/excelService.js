const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

function readExcelFiles(folderPath) {

    const files = fs.readdirSync(folderPath);

    for (const file of files) {

        // Skip macOS metadata
        if (file.startsWith("._") || file === "__MACOSX") {
            continue;
        }

        const fullPath = path.join(folderPath, file);
        const stats = fs.statSync(fullPath);

        if (stats.isDirectory()) {
            readExcelFiles(fullPath);
        }

        else if (file.endsWith(".xlsx")) {

            console.log("\nReading Excel:");
            console.log(fullPath);

            const workbook = XLSX.readFile(fullPath);

            const sheet = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheet];

            const data = XLSX.utils.sheet_to_json(worksheet);

            console.log("Rows:", data.length);
            console.log("First Row:");
            console.log(data[0]);
        }
    }
}

module.exports = readExcelFiles;