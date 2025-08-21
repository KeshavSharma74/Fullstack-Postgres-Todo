import { Router } from "express";
import { createEmployee, deleteEmployee, getEmployees, updateEmployee } from "../controllers/employee.controller.js";

const employeeRoute = Router();

employeeRoute.get('/get-employees',getEmployees);
employeeRoute.post('/create-employee',createEmployee);
employeeRoute.put('/update-employee/:id',updateEmployee);
employeeRoute.delete('/delete-employee/:id',deleteEmployee);

export default employeeRoute;