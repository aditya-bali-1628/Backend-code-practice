import fs from "fs/promises";
let a = await fs.readFile("aditya.txt")

let b = await fs.appendFile("aditya.txt",
"\n\n\nthis is amezing promise")
console.log(a.toString(),b);


