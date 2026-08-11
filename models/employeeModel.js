import pool from '../config/db.js';

// 3a. Get all employees
export const getAllEmployees = async () => {
    const [rows] = await pool.query('SELECT * FROM employees');
    return rows;
};

// 3b. Get single employee by primary key
export const getEmployeeById = async (id) => {
    const [rows] = await pool.query('SELECT * FROM employees WHERE employee_id = ?', [id]);
    return rows[0];
};

// 3c. Insert a new employee
export const insertEmployee = async (first_name, last_name, email, phone_number, salary, department_id) => {
    const [result] = await pool.query(
        'INSERT INTO employees (first_name, last_name, email, phone_number, salary, department_id) VALUES (?, ?, ?, ?, ?, ?)',
        [first_name, last_name, email, phone_number, salary, department_id]
    );
    return result.insertId;
};

// 3d. Delete an employee by primary key
export const deleteEmployeeById = async (id) => {
    await pool.query('DELETE FROM employees WHERE employee_id = ?', [id]);
};

// 3e. Remove all employees
export const deleteAllEmployees = async () => {
    await pool.query('DELETE FROM employees');
};

// 3f. Bonus: Get employees part of the department in South Africa
export const getEmployeesByLocation = async (location) => {
    const [rows] = await pool.query(
        `SELECT e.* FROM employees e 
         JOIN departments d ON e.department_id = d.department_id 
         WHERE d.location = ?`,
        [location]
    );
    return rows;
};