import * as employeeModel from '../models/employeeModel.js';

// 3a. Get all employees
export const fetchEmployees = async (req, res) => {
    try {
        const employees = await employeeModel.getAllEmployees();
        res.json(employees);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3b. Get single employee by primary key
export const fetchEmployeeById = async (req, res) => {
    try {
        const employee = await employeeModel.getEmployeeById(req.params.id);
        if (!employee) return res.status(404).json({ message: 'Employee not found' });
        res.json(employee);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3c. Insert a new employee
export const createEmployee = async (req, res) => {
    try {
        const { first_name, last_name, email, phone_number, salary, department_id } = req.body;
        const newId = await employeeModel.insertEmployee(first_name, last_name, email, phone_number, salary, department_id);
        res.status(201).json({ message: 'Employee added successfully', employee_id: newId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3d. Delete an employee by primary key
export const removeEmployee = async (req, res) => {
    try {
        await employeeModel.deleteEmployeeById(req.params.id);
        res.json({ message: 'Employee deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3e. Remove all employees
export const removeAllEmployees = async (req, res) => {
    try {
        await employeeModel.deleteAllEmployees();
        res.json({ message: 'All employees removed successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3f. Bonus: Employees in South Africa department
export const fetchEmployeesInSouthAfrica = async (req, res) => {
    try {
        const employees = await employeeModel.getEmployeesByLocation('South Africa');
        res.json(employees);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};