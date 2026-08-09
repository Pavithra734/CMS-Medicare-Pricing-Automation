# CMS Medicare Pricing Automation

An automation application for downloading, extracting, processing, and importing CMS Medicare Pricing datasets into MySQL.

The project is designed to automate CMS pricing data workflows for Clinical Laboratory Fee Schedule (CLFS), Physician Fee Schedule (PFS), Durable Medical Equipment, Prosthetics, Orthotics, and Supplies (DMEPOS), and Anesthesia data.

---

## 📌 Project Overview

This project provides an automated workflow for CMS Medicare pricing data management.

Instead of manually downloading ZIP files, extracting their contents, locating the required data files, and importing the data into MySQL, the application automates these operations through a Node.js and Express.js backend.

### Current automation flow

CMS ZIP URL

↓

Download ZIP file

↓

Extract ZIP file

↓

Extract nested ZIP files if present

↓

Locate/read data files

↓

Load data into MySQL

↓

Validate imported records

↓

Send email notification

---

## 🎯 Objectives

The main objectives of this project are:

- Automate CMS Medicare pricing file downloads.
- Extract ZIP files automatically.
- Support nested ZIP files.
- Process TXT, CSV, and Excel files.
- Import pricing data into MySQL.
- Maintain separate database tables based on dataset requirements.
- Store CLFS and PFS data in the same `clfs` table.
- Automate processing through REST APIs.
- Send email notifications after processing.
- Notify the user about both successful and failed processing.
- Allow the system to process requests even when an output file already exists.

---

# 📂 Datasets

The application currently works with the following CMS datasets.

## 1. Clinical Laboratory Fee Schedule (CLFS)

CLFS data is imported into:

```text
clfs
