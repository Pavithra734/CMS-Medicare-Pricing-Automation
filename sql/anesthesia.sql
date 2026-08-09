CREATE DATABASE IF NOT EXISTS clfsdb;

USE clfsdb;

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


-- ==========================================
-- Load Anesthesia
-- ==========================================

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


-- ==========================================
-- Validation
-- ==========================================

SELECT COUNT(*) AS total_anesthesia
FROM anesthesia;