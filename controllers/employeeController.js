const Employee = require("../models/Employee.model");

// ADD
exports.addEmployee = async (req, res) => {
    try {
        const emp = new Employee(req.body);
        await emp.save();
        res.json({ message: "Employee added", data: emp });
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

// GET all
exports.getAllEmployees = async (req, res) => {
    const employees = await Employee.find();
    res.json(employees);
};

// GET one
exports.getEmployeeById = async (req, res) => {
    try {
        const emp = await Employee.findById(req.params.id);

        if (!emp) 
            return res.status(404).json({ message: "Not found" });

        res.json(emp);
    } catch {
        res.status(400).json({ message: "Invalid ID" });
    }
};

// SEARCH
exports.searchEmployee = async (req, res) => {
    const name = req.params.name;
    const result = await Employee.findOne({ name });

    result 
        ? res.json(result) 
        : res.json({ message: "No employee with that name" });
};

// UPDATE
exports.updateEmployee = async (req, res) => {
    try {
        const updated = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        updated
            ? res.json({ message: "Updated", data: updated })
            : res.status(404).json({ message: "Not found" });

    } catch {
        res.status(400).json({ message: "Invalid ID" });
    }
};

// DELETE
exports.deleteEmployee = async (req, res) => {
    try {
        const deleted = await Employee.findByIdAndDelete(req.params.id);

        deleted
            ? res.json({ message: "Employee deleted" })
            : res.status(404).json({ message: "Not found" });

    } catch {
        res.status(400).json({ message: "Invalid ID" });
    }
};
