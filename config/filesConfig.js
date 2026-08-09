module.exports = [
  {
    name: "CLFS",
    fileName: "clfs.zip",
    url: "https://www.cms.gov/files/zip/26clabq3.zip?agree=yes&next=Accept",
    table: "clfs",
    sqlFile: "loadData.sql"
  },
  {
    name: "PFS",
    fileName: "pfs.zip",
    url: "https://www.cms.gov/files/zip/pfrev26c-posted-06-30-2026.zip",
    table: "clfs",
    sqlFile: "loadData.sql"
  },
  {
    name: "DME",
    fileName: "dmepos.zip",
    url: "https://www.cms.gov/files/zip/dme26-c.zip",
    table: "dmepos",
    sqlFile: "loadData.sql"
  },
  {
    name: "ANESTHESIA",
    fileName: "anesthesia.zip",
    url: "https://www.cms.gov/files/zip/2026-anesthesia-conversion-factors.zip",
    table: "anesthesia",
    sqlFile: "loadData.sql"
  }
];