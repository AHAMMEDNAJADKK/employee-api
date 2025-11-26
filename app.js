const express = require("express");
const employeeRoutes = require("./routes/employee.routes");

const app = express();
app.use(express.json());

// Routes
app.use("/employees", employeeRoutes);

module.exports = app;
