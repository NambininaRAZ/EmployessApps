const Employee = require("../models/Employee");

exports.createEmployee = async (req, res) => {
  const emp = new Employee(req.body);
  await emp.save();
  res.status(201).json(emp);
};

exports.getEmployees = async (req, res) => {
  const emps = await Employee.find();
  res.json(emps);
};

exports.getEmployeeById = async (req, res) => {
  const emp = await Employee.findById(req.params.id);
  if (!emp) return res.status(404).json({ message: "Not found" });
  res.json(emp);
};

exports.updateEmployee = async (req, res) => {
  const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!emp) return res.status(404).json({ message: "Not found" });
  res.json(emp);
};

exports.deleteEmployee = async (req, res) => {
  const emp = await Employee.findByIdAndDelete(req.params.id);
  if (!emp) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted successfully" });
};
