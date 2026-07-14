const fs = require("fs");
const zlib = require("zlib");
const path = require("path");

// Input .gz file
const input = path.join(__dirname, "sample.gz");

// Output file
const output = path.join(__dirname, "output.txt");

// Create streams
const readStream = fs.createReadStream(input);
const writeStream = fs.createWriteStream(output);

// Unzip using zlib
readStream
  .pipe(zlib.createGunzip())
  .pipe(writeStream)
  .on("finish", () => {
    console.log("File extracted successfully!");
  })
  .on("error", (err) => {
    console.error("Error:", err);
  });