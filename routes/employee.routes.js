const express = require("express");

const {
    addEmployee,
    getAllEmployees,
    getEmployeeById,
    searchEmployee,
    updateEmployee,
    deleteEmployee
} = require("../controllers/employeeController")

const router =express.Router();

router.post("/", addEmployee);
router.get("/", getAllEmployees);
router.get("/:id", getEmployeeById);
router.get("/search/:name", searchEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;
