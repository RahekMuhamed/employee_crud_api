// db.js
// This code connects to a MongoDB database using Mongoose.
const mongoose = require("mongoose");
// Connect to the MongoDB database
const dbURI =
  "mongodb+srv://raheksalem:Raheek6019@crud-operation.ovvul3o.mongodb.net/employee-db";

//   mongoose.connect(dbURI, {
    
//   }).then(() => {
//     console.log("Database connected successfully");
//   }).catch((err) => {
//     console.error("Database connection error:", err);
//   });
module.exports = () => {
 return mongoose.connect(dbURI);
};
