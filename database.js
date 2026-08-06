import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Initialize dotenv to read variables from the .env file
dotenv.config();

// 3. Link database using promises and environment variables
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

// 4a. Function that returns all the employee data
const getEmployees = async () => {
    try {
        const [rows] = await pool.query('SELECT * FROM employees');
        return rows;
    } catch (error) {
        console.error("Error fetching employees:", error.message);
    }
};

// 4b. Function that returns a single employee based on their employee_id
const getEmployeeById = async (id) => {
    try {
        const [rows] = await pool.query('SELECT * FROM employees WHERE employee_id = ?', [id]);
        return rows[0];
    } catch (error) {
        console.error("Error fetching employee:", error.message);
    }
};

// 4c. Function that adds a new employee and returns all employees
const addEmployee = async (firstName, lastName, email, position, salary) => {
    try {
        await pool.query(
            'INSERT INTO employees (first_name, last_name, email, position, salary) VALUES (?, ?, ?, ?, ?)',
            [firstName, lastName, email, position, salary]
        );
        console.log(`Successfully added employee: ${firstName} ${lastName}`);
        return await getEmployees();
    } catch (error) {
        console.error("Error adding employee:", error.message);
    }
};

// 4d. Function that removes an employee based on employee id and returns all employees
const removeEmployee = async (id) => {
    try {
        await pool.query('DELETE FROM employees WHERE employee_id = ?', [id]);
        console.log(`Successfully removed employee with ID: ${id}`);
        return await getEmployees();
    } catch (error) {
        console.error("Error removing employee:", error.message);
    }
};

// 4e. Function that updates all values of an employee based on employee id and returns the edited data
const updateEmployee = async (id, firstName, lastName, email, position, salary) => {
    try {
        await pool.query(
            'UPDATE employees SET first_name = ?, last_name = ?, email = ?, position = ?, salary = ? WHERE employee_id = ?',
            [firstName, lastName, email, position, salary, id]
        );
        console.log(`Successfully updated employee with ID: ${id}`);
        return await getEmployeeById(id);
    } catch (error) {
        console.error("Error updating employee:", error.message);
    }
};

// Test and display everything in the terminal
const runTests = async () => {
    console.log("--- 1. All Employees ---");
    console.log(await getEmployees());

    console.log("\n--- 2. Single Employee (ID: 1) ---");
    console.log(await getEmployeeById(1));

    console.log("\n--- 3. Add Employee & Return All ---");
    console.log(await addEmployee('Diana', 'Prince', 'diana@picknsteal.com', 'Supervisor', 18000.00));

    console.log("\n--- 4. Update Employee (ID: 2) & Return Edited Data ---");
    console.log(await updateEmployee(2, 'Robert', 'Jones', 'robert@picknsteal.com', 'Senior Cashier', 15000.00));

    console.log("\n--- 5. Remove Employee (ID: 3) & Return All ---");
    console.log(await removeEmployee(3));
};

runTests();