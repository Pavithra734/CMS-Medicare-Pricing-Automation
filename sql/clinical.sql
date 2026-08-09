CREATE DATABASE IF NOT EXISTS clfsdb;

USE clfsdb;

DROP TABLE IF EXISTS clfs;

CREATE TABLE clfs (
    year INT NOT NULL,
    hcpcs_code VARCHAR(10) NOT NULL,
    effective_date DATE NOT NULL,
    payment_rate DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (hcpcs_code, effective_date)
);


-- ==========================================
-- Load CLFS
-- ==========================================

LOAD DATA LOCAL INFILE
'C:/Users/lenovo/OneDrive/Desktop/Database/CLFS-Automation/extracted/clfs/PUF_CLFS_CY2026_Q3V1.txt'
IGNORE
INTO TABLE clfs
FIELDS TERMINATED BY '~'
LINES TERMINATED BY '\n'
IGNORE 5 LINES
(
    year,
    hcpcs_code,
    @modifier,
    @effective_date,
    @indicator,
    payment_rate,
    @description
)
SET effective_date =
    STR_TO_DATE(@effective_date, '%Y%m%d');


-- ==========================================
-- Load PFS QP
-- ==========================================

LOAD DATA LOCAL INFILE
'C:/Users/lenovo/OneDrive/Desktop/Database/CLFS-Automation/extracted/pfs/pfrev26c/PFREV26C_QP/PFREV26C.txt'
IGNORE
INTO TABLE clfs
FIELDS TERMINATED BY ','
OPTIONALLY ENCLOSED BY '"'
LINES TERMINATED BY '\r\n'
(
    year,
    @mac_code,
    @locality_number,
    hcpcs_code,
    @modifier,
    @payment_rate,
    @facility_payment,
    @field8,
    @field9,
    @field10,
    @field11,
    @field12,
    @field13,
    @field14,
    @field15,
    @field16
)
SET
    effective_date = '2026-01-01',
    payment_rate =
        CAST(@payment_rate AS DECIMAL(10,2));


-- ==========================================
-- Load PFS non-QP
-- ==========================================

LOAD DATA LOCAL INFILE
'C:/Users/lenovo/OneDrive/Desktop/Database/CLFS-Automation/extracted/pfs/pfrev26c/PFREV26C_nonQP/PFREV26C.txt'
IGNORE
INTO TABLE clfs
FIELDS TERMINATED BY ','
OPTIONALLY ENCLOSED BY '"'
LINES TERMINATED BY '\r\n'
(
    year,
    @mac_code,
    @locality_number,
    hcpcs_code,
    @modifier,
    @payment_rate,
    @facility_payment,
    @field8,
    @field9,
    @field10,
    @field11,
    @field12,
    @field13,
    @field14,
    @field15,
    @field16
)
SET
    effective_date = '2026-01-01',
    payment_rate =
        CAST(@payment_rate AS DECIMAL(10,2));


-- ==========================================
-- Validation
-- ==========================================

SELECT COUNT(*) AS total_records
FROM clfs;