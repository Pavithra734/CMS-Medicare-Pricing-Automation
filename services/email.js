const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }

});


async function sendEmail(
    toEmail,
    automationName,
    status,
    processedFiles,
    sqlResult
) {

    const fileList =
        processedFiles && processedFiles.length > 0
            ? processedFiles.join(", ")
            : "No files processed";


    let tableName =
        sqlResult?.table || "N/A";


    let queryOutput =
        sqlResult?.queryOutput || "";


    // ---------------------------------------------
    // Extract total records
    // ---------------------------------------------

    let totalRecords = "N/A";

    const countMatch =
        queryOutput.match(
            /total_records\s*\n\s*(\d+)/i
        );

    if (countMatch) {
        totalRecords = countMatch[1];
    }


    // ---------------------------------------------
    // Create HTML email
    // ---------------------------------------------

    let htmlData = "";


    if (status === "SUCCESS") {

        htmlData = `

            <h3>Processed Data - First 10 Records</h3>

            <pre style="
                background:#f5f5f5;
                padding:15px;
                border:1px solid #ddd;
                border-radius:5px;
                font-family:monospace;
                white-space:pre-wrap;
            ">${queryOutput}</pre>

        `;

    }


    const html = `

    <html>

    <body style="
        font-family: Arial, sans-serif;
        line-height: 1.6;
    ">

        <h2>Healthcare Automation System</h2>

        <hr>

        <p>
            <strong>Automation:</strong>
            ${automationName}
        </p>

        <p>
            <strong>Status:</strong>
            ${status}
        </p>

        <p>
            <strong>Processed Table:</strong>
            ${tableName}
        </p>

        <p>
            <strong>Total Records:</strong>
            ${totalRecords}
        </p>

        <p>
            <strong>Processed Source Files:</strong>
            ${fileList}
        </p>

        ${htmlData}

        <hr>

        <p>
            Processing completed.
        </p>

        <p>
            This notification is sent regardless of whether
            the output already existed or was newly generated.
        </p>

    </body>

    </html>

    `;


    // ---------------------------------------------
    // Send email
    // ---------------------------------------------

    await transporter.sendMail({

        from: process.env.EMAIL_USER,

        to: toEmail,

        subject:
            `Healthcare Automation - ${status}`,

        html: html

    });


    console.log(
        "Email Sent Successfully"
    );

}


module.exports = sendEmail;