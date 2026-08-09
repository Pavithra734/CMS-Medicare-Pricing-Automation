CREATE DATABASE IF NOT EXISTS clfsdb;

USE clfsdb;

DROP TABLE IF EXISTS dmepos;


CREATE TABLE dmepos
(
    pricing_year INT,

    procedure_cd VARCHAR(20),

    state_cd VARCHAR(5),

    modifier1 VARCHAR(10),

    modifier2 VARCHAR(10),

    modifier3 VARCHAR(10),

    allowance_amt DECIMAL(10,2),

    description VARCHAR(255)
);


-- ==========================================
-- Load DME
-- ==========================================

LOAD DATA LOCAL INFILE
'C:/Users/lenovo/OneDrive/Desktop/Database/CLFS-Automation/extracted/dmepos/DMEPOS_JUL.txt'
INTO TABLE dmepos
FIELDS TERMINATED BY '~'
LINES TERMINATED BY '\r\n'
(
    pricing_year,
    procedure_cd,
    state_cd,
    modifier1,
    modifier2,
    modifier3,
    allowance_amt,
    description
);


-- ==========================================
-- Validation
-- ==========================================

SELECT COUNT(*) AS total_dmepos
FROM dmepos;