async function startAutomation(type) {

    const status =
        document.getElementById("status");

    const indicator =
        document.getElementById("statusIndicator");

    const buttons =
        document.querySelectorAll(".automation-btn");


    let projectName = "";


    if (type === "clinical") {
        projectName = "Clinical + Physician Automation";
    }

    if (type === "dme") {
        projectName = "DME Automation";
    }

    if (type === "anesthesia") {
        projectName = "Anesthesia Automation";
    }


    buttons.forEach(button => {
        button.disabled = true;
    });


    status.innerHTML =
        `<i class="fa-solid fa-spinner fa-spin"></i>
         ${projectName} is processing...`;

    indicator.innerText = "Processing...";
    indicator.style.color = "#2563eb";


    try {

        const response =
            await fetch(
                `/api/import/${type}`,
                {
                    method: "POST"
                }
            );


        const result =
            await response.json();


        if (response.ok) {

            status.innerHTML =
                `<i class="fa-solid fa-circle-check"></i>
                 ${projectName} completed successfully.`;

            indicator.innerText = "Completed";
            indicator.style.color = "#16a34a";


            alert(
                `${projectName}\n\n` +
                `Processing completed successfully.\n\n` +
                `Email notification sent.`
            );

        } else {

            throw new Error(
                result.error ||
                result.message ||
                "Automation failed"
            );

        }


    } catch (error) {

        console.error(error);


        status.innerHTML =
            `<i class="fa-solid fa-circle-xmark"></i>
             ${projectName} failed.`;

        indicator.innerText = "Failed";
        indicator.style.color = "#dc2626";


        alert(
            `${projectName}\n\n` +
            `Processing failed.\n\n` +
            error.message
        );

    } finally {

        buttons.forEach(button => {
            button.disabled = false;
        });

    }

}


function exitApplication() {

    const confirmExit =
        confirm(
            "Are you sure you want to exit the application?"
        );


    if (confirmExit) {

        window.close();

    }

}