//use cruddb
use("Cruddb");

console.log(db);
db.createCollection("webdev"); //create collection of database
// insert one data in collection
db.webdev.insertOne({
    name: "aditya",
    age: "21",
    degree: "btech",
    cgpa: "8.5"
})
//insert many data in collection
db.webdev.insertMany
    (
        [
            {
                "name": "Aditya",
                "age": "21",
                "degree": "BTech",
                "cgpa": "8.5"
            },
            {
                "name": "Rahul",
                "age": "22",
                "degree": "BSc",
                "cgpa": "7.8"
            },
            {
                "name": "Priya",
                "age": "20",
                "degree": "BCA",
                "cgpa": "8.9"
            },
            {
                "name": "Ananya",
                "age": "23",
                "degree": "MTech",
                "cgpa": "9.1"
            },
            {
                "name": "Siddharth",
                "age": "21",
                "degree": "BBA",
                "cgpa": "7.5"
            }
        ]
    )
//find all data in collection
let a = db.webdev.find({ age: "21" });
//     console.log(a);
// console.log(a.count());
console.log(a.toArray()); //convert object to array
let b = db.webdev.findOne({ age: "21" }); //find only one data
//  
console.log(b);

db.webdev.updateOne({cgpa:"8.5",},{$set:{cgpa:"10.0"}}) //update one data

db.webdev.updateMany({age:"21"},{$set:{age:"25"}})  // update many data

db.webdev.deleteOne({age:"23"})   // delte one data

db.webdev.deleteMany({age:"25"})  //delete many data