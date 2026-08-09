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

-- Load CLFS file
LOAD DATA LOCAL INFILE 'C:\Users\lenovo\OneDrive\Desktop\Database\CLFS-Automation\extracted\clfs\PUF_CLFS_CY2026_Q3V1.txt'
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
SET effective_date = STR_TO_DATE(@effective_date,'%Y%m%d');

-- Load PFS file directly into the same table
LOAD DATA LOCAL INFILE 'C:\Users\lenovo\OneDrive\Desktop\Database\CLFS-Automation\extracted\pfs\pfrev26c\PFREV26C_QP\PFREV26C.txt'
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
    payment_rate = CAST(@payment_rate AS DECIMAL(10,2));

-- Load PFS non-QP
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
    effective_date='2026-01-01',
    payment_rate=CAST(@payment_rate AS DECIMAL(10,2));    

SELECT COUNT(*) AS total_records
FROM clfs;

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

SELECT COUNT(*) AS total_dmepos
FROM dmepos;


DROP TABLE IF EXISTS anesthesia;

CREATE TABLE anesthesia (
    pricing_year INT NOT NULL,
    mdcr_carrier_id VARCHAR(10) NOT NULL,
    mdcr_fee_schd_id VARCHAR(10) NOT NULL,
    conv_factor_amt DECIMAL(10,2) NOT NULL,

    PRIMARY KEY (
        pricing_year,
        mdcr_carrier_id,
        mdcr_fee_schd_id
    )
);

LOAD DATA LOCAL INFILE
'C:/Users/lenovo/OneDrive/Desktop/Database/CLFS-Automation/extracted/anesthesia/Anesthesia CY 2026 locality adjusted CF with update factor 20NOV25_508.csv'
INTO TABLE anesthesia
FIELDS TERMINATED BY ','
OPTIONALLY ENCLOSED BY '"'
LINES TERMINATED BY '\r\n'
IGNORE 5 LINES
(
    mdcr_carrier_id,
    mdcr_fee_schd_id,
    @locality_name,
    @work_gpci,
    @pe_gpci,
    @mp_gpci,
    conv_factor_amt,
    @qualifying_cf
)
SET pricing_year = 2026;

SELECT COUNT(*) AS total_records FROM clfs;

SELECT COUNT(*) AS total_dmepos FROM dmepos;

SELECT COUNT(*) AS total_anesthesia FROM anesthesia;