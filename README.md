# CMS Medicare Pricing Automation

A Node.js-based automation application for downloading, extracting, processing, and importing CMS Medicare pricing datasets into MySQL.

The application automates the processing of:

- Clinical Laboratory Fee Schedule (CLFS)
- Physician Fee Schedule (PFS)
- Durable Medical Equipment, Prosthetics, Orthotics, and Supplies (DMEPOS)
- Anesthesia

---

## Project Overview

CMS Medicare pricing files are published as ZIP files containing different data files and, in some cases, nested ZIP files.

Manually processing these files requires:

1. Downloading the ZIP file.
2. Extracting the ZIP file.
3. Extracting nested ZIP files.
4. Locating the required TXT, CSV, or Excel file.
5. Loading the data into MySQL.
6. Validating the imported records.
7. Sending a processing notification.

This project automates this workflow using Node.js, Express.js, MySQL, and supporting services.

---

## Automation Workflow

```text
CMS Dataset URL
       |
       v
Download ZIP
       |
       v
Extract ZIP
       |
       v
Extract Nested ZIPs
       |
       v
Locate Data Files
       |
       v
Process Data
       |
       v
Load into MySQL
       |
       v
Validate Records
       |
       v
Send Email Notification
