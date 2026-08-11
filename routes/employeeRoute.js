import express from 'express';
import {
    fetchEmployees,
    fetchEmployeeById,
    createEmployee,
    removeEmployee,
    removeAllEmployees,
    fetchEmployeesInSouthAfrica
} from '../controller/employeeController.js';

const router = express.Router();

router.get('/employees', fetchEmployees);
router.get('/employees/south-africa', fetchEmployeesInSouthAfrica); // 3f Bonus Route
router.get('/employees/:id', fetchEmployeeById);                    // 3b Single employee
router.post('/employees', createEmployee);                          // 3c Insert employee
router.delete('/employees/:id', removeEmployee);                    // 3d Delete single employee
router.delete('/employees', removeAllEmployees);                    // 3e Remove all employees

export default router;