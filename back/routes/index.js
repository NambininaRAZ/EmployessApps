const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const employeeController = require("../controllers/employeeController");
const authMiddleware = require("../middlewares/authMiddleware");

// Auth
router.post("/login", authController.login);

// Employees (protected)
router.post("/employees", authMiddleware, employeeController.createEmployee);
router.get("/employees", authMiddleware, employeeController.getEmployees);
router.get("/employees/:id", authMiddleware, employeeController.getEmployeeById);
router.put("/employees/:id", authMiddleware, employeeController.updateEmployee);
router.delete("/employees/:id", authMiddleware, employeeController.deleteEmployee);

module.exports = router;
