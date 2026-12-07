import express from 'express';
import { getAllUsers, getUserById, updateUser, deleteUser } from '../controllers/userController.js';
import { authenticateToken, requireRole } from '../middlewares/authMiddleware.js';

const router = express.Router();

// SEC-04 FIX: Restrict all users list strictly to authenticated administrators
router.get('/', authenticateToken, requireRole('admin'), getAllUsers);

// SEC-01 FIX: Authenticate before viewing specific user profile (controller enforces self-or-admin)
router.get('/:id', authenticateToken, getUserById);

// SEC-01 & SEC-02 FIX: Authenticate before modifying profile (controller enforces self-or-admin & blocks role escalation)
router.put('/:id', authenticateToken, updateUser);

// Delete strictly restricted to admin
router.delete('/:id', authenticateToken, requireRole('admin'), deleteUser);

export default router;
