const { error } = require("console");
const fs = require("fs");
console.log(fs);

//call back function
fs.writeFile("aditya.txt", "aditya is good boy",()=>{
    console.log("done");
    fs.readFile("aditya.txt",(error,Data)=>{
        console.log(error,Data.toString());
        console.log("good");
    })
  
})

fs.appendFile("harry.txt","harryrobo",(e,d)=>{
    console.log(d)
})
console.log("ending");