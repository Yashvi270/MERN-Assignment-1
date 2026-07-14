const fs = require('fs').promises
const path = require('path')

async function runFileOperations() {
    const filename = 'sample.txt'
    const renamedFilename = 'important_notes.txt'
    const folderName = 'my_logs'

    try {
        console.log('--- Starting File System Operations --- \n');

        // Create and write data to a file (overwrites if it exists)
        await fs.writeFile(filename, 'Hello! This is the first line of our file.\n');
        console.log(`Created and wrote to: ${filename}`);

        // Add data to the end of an existing file without deleting it
        await fs.appendFile(filename, 'This is an appended second line!\n');
        console.log(`Appended new content to: ${filename}`);

        // Read the contents of the file (specify 'utf8' to get readable text)
        const fileContent = await fs.readFile(filename, 'utf8');
        console.log('\nFile Content reading:');
        console.log(fileContent);

        // Create a new directory/folder
        await fs.mkdir(folderName, { recursive: true });
        console.log(`Created directory: ${folderName}`);

        // Change file name or move it to a different path
        const destinationPath = path.join(folderName, renamedFilename);
        await fs.rename(filename, destinationPath);
        console.log(`Renamed & moved ${filename}${destinationPath}`);

        // 6. READDIR: Read the contents of a directory (list all files inside)
        const filesInsideFolder = await fs.readdir(folderName);
        console.log(`Files inside "${folderName}":`, filesInsideFolder);

        // 7. STAT: Get metadata about a file (size, creation date, if it's a folder, etc.)
        const stats = await fs.stat(destinationPath);
        console.log('\n File Metadata:');
        console.log(`- Is file? ${stats.isFile()}`);
        console.log(`- File size: ${stats.size} bytes`);
        console.log(`- Last modified: ${stats.mtime}\n`);

        // 8. UNLINK: Delete a file
        await fs.unlink(destinationPath);
        console.log(` Deleted file: ${destinationPath}`);

        // 9. RMDIR: Delete a directory
        await fs.rm(folderName, { recursive: true });
        console.log(` Deleted folder: ${folderName}`);

        console.log('\n--- All operations completed successfully! ---');

    } catch (error) {
        console.error(' An error occurred during file operations:', error.message);
    }
}

// Run the function
runFileOperations();