// index.js
// This code sets up a basic Express server that listens on port 3000.
const express = require("express");
// Importing body-parser to parse JSON bodies
const bodyParser = require("body-parser");
//local imports
// Import the database connection module
const db = require("./db");
const employeeRoutes = require("./routes/employee.routes");
const {errorHandler} = require("./middlewares/index");
// Create an instance of an Express application
const app = express();
// Use body-parser middleware to parse JSON request bodies
app.use(bodyParser.json());
app.use("/api/employees", employeeRoutes);
app.use(errorHandler);

// app.listen(3000, () => {
//       console.log("Server is running on port 3000");
//     });
// Connect to the database
db()
  .then(() => {
    console.log("Database connected successfully");

    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.error("Database connection error:", err);
  });
