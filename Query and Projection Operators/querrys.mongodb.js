use("operators");

console.log(db);

db.createCollection("Examples");

// db.Examples.insertMany( [
//     {
//         "name": "Aditya",
//         "age": 21,
//         "degree": "BTech",
//         "cgpa": 8.5,
//         "courses": ["DBMS", "OS", "DSA"],
//         "address": {
//             "city": "Mumbai",
//             "pincode": 400001
//         }
//     },
//     {
//         "name": "Rahul",
//         "age": 22,
//         "degree": "BSc",
//         "cgpa": 7.8,
//         "courses": ["Maths", "Physics"],
//         "address": {
//             "city": "Delhi",
//             "pincode": 110001
//         }
//     },
//     {
//         "name": "Priya",
//         "age": 20,
//         "degree": "BCA",
//         "cgpa": 8.9,
//         "courses": ["JavaScript", "React", "DBMS"],
//         "address": {
//             "city": "Pune",
//             "pincode": 411001
//         }
//     },
//     {
//         "name": "Ananya",
//         "age": 23,
//         "degree": "MTech",
//         "cgpa": 9.1,
//         "courses": ["ML", "AI", "Data Science"],
//         "address": {
//             "city": "Bangalore",
//             "pincode": 560001
//         }
//     },
//     {
//         "name": "Siddharth",
//         "age": 21,
//         "degree": "BBA",
//         "cgpa": 7.5,
//         "courses": ["Marketing", "Finance"],
//         "address": {
//             "city": "Hyderabad",
//             "pincode": 500001
//         }
//     },
//     {
//         "name": "Meera",
//         "age": 24,
//         "degree": "MSc",
//         "cgpa": 8.3,
//         "courses": ["Bioinformatics", "Genetics"],
//         "address": {
//             "city": "Chennai",
//             "pincode": 600001
//         }
//     },
//     {
//         "name": "Vikram",
//         "age": 22,
//         "degree": "BCom",
//         "cgpa": 7.9,
//         "courses": ["Accounting", "Business Law"],
//         "address": {
//             "city": "Kolkata",
//             "pincode": 700001
//         }
//     },
//     {
//         "name": "Neha",
//         "age": 20,
//         "degree": "BTech",
//         "cgpa": 9.0,
//         "courses": ["Cyber Security", "Networks"],
//         "address": {
//             "city": "Ahmedabad",
//             "pincode": 380001
//         }
//     },
//     {
//         "name": "Arjun",
//         "age": 25,
//         "degree": "MBA",
//         "cgpa": 8.7,
//         "courses": ["Management", "Economics"],
//         "address": {
//             "city": "Jaipur",
//             "pincode": 302001
//         }
//     },
//     {
//         "name": "Kavya",
//         "age": 23,
//         "degree": "BCA",
//         "cgpa": 8.6,
//         "courses": ["Python", "Data Structures"],
//         "address": {
//             "city": "Lucknow",
//             "pincode": 226001
//         }
//     }
// ]);

// let a = db.Examples.find({ "age": 21 });
// console.log(a);

//THIS IS THE COMPARISON OPERATORS


let a = db.Examples.find({"age": {$eq: 21}});
console.log(a);

let b = db.Examples.find({"cgpa": {$gte: 8.5}});
console.log(b);


let c = db.Examples.find({degree: {$in: ["BCA", "BBA"]}});
console.log(c);

let d = db.Examples.find({age: {$nin: ["21", "22"]}});
console.log(d);


//LOGICAL OPERATOTRS

