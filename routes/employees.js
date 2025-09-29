// routes/employees.js (or whatever you named this file)
const express = require('express');
const router = express.Router();

// DO NOT import the controller at the top level
// const employeeController = require("../controllers/EmployeeController.js"); // ❌ Remove this line

// Instead, import the controller inside each route handler
// This ensures the controller is only loaded when a request is made
// and the database connection is already established

// Get all employees
router.get('/', (req, res) => {
    const employeeController = require("../controllers/EmployeeController.js");
    employeeController.list(req, res);
});

// Get single employee by id
router.get('/show/:id', (req, res) => {
    const employeeController = require("../controllers/EmployeeController.js");
    employeeController.show(req, res);
});

// Create employee
router.get('/create', (req, res) => {
    const employeeController = require("../controllers/EmployeeController.js");
    employeeController.create(req, res);
});

// Save employee
router.post('/save', (req, res) => {
    const employeeController = require("../controllers/EmployeeController.js");
    employeeController.save(req, res);
});

// Edit employee
router.get('/edit/:id', (req, res) => {
    const employeeController = require("../controllers/EmployeeController.js");
    employeeController.edit(req, res);
});

// Update employee
router.post('/update/:id', (req, res) => {
    const employeeController = require("../controllers/EmployeeController.js");
    employeeController.update(req, res);
});

// Delete employee
router.post('/delete/:id', (req, res) => {
    const employeeController = require("../controllers/EmployeeController.js");
    employeeController.delete(req, res);
});

// Export router as a module
module.exports = router;