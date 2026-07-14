const fs = require("fs");
const util = require("util");

// Promisify fs.unlink
const unlinkAsync = util.promisify(fs.unlink);

async function deleteFile() {
  try {
    await unlinkAsync("test.txt");
    console.log("File deleted successfully.");
  } catch (err) {
    console.error("Error deleting file:", err.message);
  }
}

deleteFile();