//__dirname and __filename
console.log("=== File & Directory Info ===");
console.log(`Current Directory: ${__dirname}`);
console.log(`Current File Path: ${__filename}`);
console.log("-----------------------------------\n");

// global
global.myAppVersion = "v2.5.0";
console.log(`App Version (from global): ${global.myAppVersion}`);
console.log("-----------------------------------\n");

// process
console.log("=== Environment & Process Info ===");
console.log(`Node.js Version: ${process.version}`);
console.log(`Operating System Platform: ${process.platform}`);
console.log(`Current Working Directory: ${process.cwd()}`);

// Reading command-line arguments 
const environment = process.argv[2] || 'development';
console.log(`Target Environment: ${environment}`);
console.log("-----------------------------------\n");

//Handling binary data
console.log("=== Binary Data Handling ===");
const standardText = "Hello, Node.js!";
const bufferData = Buffer.from(standardText, "utf-8");
console.log("Buffer (Hexadecimal):", bufferData);
console.log("Decoded from Buffer:", bufferData.toString("utf-8"));
console.log("-----------------------------------\n");

// setTimeout and setInterval
console.log("Starting a 2-second timer...");
setTimeout(() => {
    console.log("\n Timer finished! Exiting process now.");
    
    //cleanly terminate the program
    process.exit(0); 
}, 2000);