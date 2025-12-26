import express from 'express';
import {
    getAllUsers,
  updateUser,
  deleteUser
} from '../controllers/adminUserController.js';

const router = express.Router();

// Get all users with stats
router.get('/', getAllUsers);

// Update user by ID
router.put('/:userId', updateUser);

// Delete user by ID
router.delete('/:userId', deleteUser);

export default router;
