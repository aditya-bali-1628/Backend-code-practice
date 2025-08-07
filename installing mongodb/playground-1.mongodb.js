/* global use, db */
// MongoDB Playground
// To disable this template go to Settings | MongoDB | Use Default Template For Playground.
// Make sure you are connected to enable completions and to be able to run a playground.
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.
// The result of the last command run in a playground is shown on the results panel.
// By default the first 20 documents will be returned with a cursor.
// Use 'console.log()' to print to the debug output.
// For more documentation on playgrounds please refer to
// https://www.mongodb.com/docs/mongodb-vscode/playgrounds/

// Select the database to use.
use('website');

// Insert a few documents into the sales collection.
db.getCollection('programs').insertMany([
  {
    "name": "Aditya",
    "age": "20",
    "degree": "BCA"
  },
  {
    "name": "Rahul",
    "age": "22",
    "degree": "BSc Computer Science"
  },
  {
    "name": "Sneha",
    "age": "21",
    "degree": "BBA"
  },
  {
    "name": "Amit",
    "age": "23",
    "degree": "MCA"
  },
  {
    "name": "Pooja",
    "age": "24",
    "degree": "MBA"
  },
  {
    "name": "Rohan",
    "age": "25",
    "degree": "BTech"
  },
  {
    "name": "Priya",
    "age": "22",
    "degree": "BCom"
  },
  {
    "name": "Vikram",
    "age": "26",
    "degree": "MTech"
  },
  {
    "name": "Neha",
    "age": "21",
    "degree": "BA"
  },
  {
    "name": "Saurabh",
    "age": "23",
    "degree": "BSc IT"
  }
]);

// Run a find command to view items sold on April 4th, 2014.
console.log("done inserting data");