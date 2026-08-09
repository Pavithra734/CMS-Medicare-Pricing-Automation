const { exec } = require("child_process");
const path = require("path");

function runSQL(sqlFileName, tableName) {

    return new Promise((resolve, reject) => {

        const mysqlExe =
            `"C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin\\mysql.exe"`;

        const sqlFile =
            `"${path.join(__dirname, "../sql", sqlFileName)}"`;

        const command =
            `${mysqlExe} --local-infile=1 -u root -pPavi@734 clfsdb < ${sqlFile}`;

        console.log(`Executing SQL file: ${sqlFileName}`);

        exec(command, (error, stdout, stderr) => {

            if (error) {

                console.error("SQL Error:");
                console.error(stderr);

                reject(error);
                return;
            }

            console.log(stdout);

            if (stderr.trim()) {
                console.log(stderr);
            }

            console.log(
                `${sqlFileName} Executed Successfully`
            );

            // Get record count and sample data
            const countQuery =
                `SELECT COUNT(*) AS total_records FROM ${tableName};`;

            const dataQuery =
                `SELECT * FROM ${tableName} LIMIT 10;`;

            const queryCommand =
                `${mysqlExe} -u root -pPavi@734 -D clfsdb -e "${countQuery} ${dataQuery}"`;

            exec(queryCommand, (queryError, queryStdout, queryStderr) => {

                if (queryError) {

                    console.error("Query Error:");
                    console.error(queryStderr);

                    reject(queryError);
                    return;
                }

                console.log(
                    `Processed table: ${tableName}`
                );

                console.log(queryStdout);

                resolve({

                    table: tableName,

                    queryOutput: queryStdout

                });

            });

        });

    });

}

module.exports = runSQL;