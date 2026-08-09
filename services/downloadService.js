const axios = require("axios");
const fs = require("fs");
const path = require("path");

async function downloadFile(url, fileName) {
    const downloadFolder = path.join(__dirname, "../downloads");

    if (!fs.existsSync(downloadFolder)) {
        fs.mkdirSync(downloadFolder);
    }

    const filePath = path.join(downloadFolder, fileName);

    const response = await axios({
        method: "GET",
        url,
        responseType: "stream"
    });

    const writer = fs.createWriteStream(filePath);

    response.data.pipe(writer);

    return new Promise((resolve, reject) => {
        writer.on("finish", () => resolve(filePath));
        writer.on("error", reject);
    });
}

module.exports = downloadFile;