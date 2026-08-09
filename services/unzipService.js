const fs = require("fs");
const path = require("path");
const unzipper = require("unzipper");

async function extract(zipFile, destination) {
    await fs
        .createReadStream(zipFile)
        .pipe(unzipper.Extract({ path: destination }))
        .promise();
}

// Recursively search for ZIP files
async function extractNestedZips(folder) {

    const items = fs.readdirSync(folder);

    for (const item of items) {

        const fullPath = path.join(folder, item);

        const stats = fs.statSync(fullPath);

        if (stats.isDirectory()) {

            // Search inside subfolder
            await extractNestedZips(fullPath);

        } else if (item.toLowerCase().endsWith(".zip")) {

            const outputFolder = path.join(
                folder,
                path.basename(item, ".zip")
            );

            if (!fs.existsSync(outputFolder)) {
                fs.mkdirSync(outputFolder, { recursive: true });
            }

            console.log(`Extracting nested ZIP: ${item}`);

            await extract(fullPath, outputFolder);

            console.log(`${item} extracted.`);

            // Check if extracted folder contains more ZIPs
            await extractNestedZips(outputFolder);
        }
    }
}

async function unzipFile(zipPath) {

    const folderName = path.basename(zipPath, ".zip");

    const extractPath = path.join(
        __dirname,
        "../extracted",
        folderName
    );

    if (!fs.existsSync(extractPath)) {
        fs.mkdirSync(extractPath, { recursive: true });
    }

    await extract(zipPath, extractPath);

    console.log(`${folderName} extracted successfully.`);

    // Recursively extract nested ZIPs
    await extractNestedZips(extractPath);

    return extractPath;
}

module.exports = unzipFile;