import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  getSingleEmployee,
  updateEmployee,
} from '../controllers/employeeController.js';
import {
  employeeCreateValidator,
  employeeUpdateValidator,
} from '../validators/employeeValidator.js';

const router = express.Router();

router.get('/', getAllEmployees);
router.get('/:id', getSingleEmployee);
router.post(
  '/',
  upload.fields([
    { name: 'profileImage', maxCount: 1 },
    { name: 'resumePdf', maxCount: 1 },
  ]),
  employeeCreateValidator,
  createEmployee
);
router.put(
  '/:id',
  upload.fields([
    { name: 'profileImage', maxCount: 1 },
    { name: 'resumePdf', maxCount: 1 },
  ]),
  employeeUpdateValidator,
  updateEmployee
);
router.delete('/:id', deleteEmployee);

export default router;