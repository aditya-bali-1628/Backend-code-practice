// you have to write a node js program to clear 
// clutter inside of a directory and orgnized 
// the contents of that directory folders

// 1.name.png
// 2.name.jpg
// 3.this.pdf
// 4.harry.zip
// 5.catch.jpg
import fs from "fs/promises"; // Import the promises-based fs module for async operations
import fsn from "fs"; // Import the synchronous fs module
import path from "path"; // Import path module for working with file paths

// ✅ Define the base directory where cluttered files are located
let basepath = "C:\\Users\\Aditya Bali\\OneDrive\\ドキュメント\\backendCode\\clear the cutter";

// ✅ Read the contents of the directory asynchronously
const directoryPath = await fs.readdir(basepath);

for (const item of directoryPath) {
    console.log(item); // Print each file/folder name in the directory

    // ✅ Extract the file extension from the filename
    let ext = item.split(".")[item.split(".").length - 1];

    // ✅ Ignore JavaScript (.js) and JSON (.json) files
    if (ext != "js" && ext != "json" && ext.split(".").length > 1) {
        
        // ✅ Check if a folder with the same name as the extension already exists
        if (fsn.existsSync(path.join(basepath, ext))) {
            // ✅ If the folder exists, move the file into the corresponding folder
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item));
        } else {
            // ✅ If the folder does not exist, create a new folder for the file type
            fs.mkdir(ext);
            // ✅ Move the file into the newly created folder
            fs.rename(path.join(basepath, item), path.join(basepath, ext, item));
        }
    }
}

