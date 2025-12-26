import express from 'express';
import { createBookings, getUserBookings, cancelBooking } from '../controllers/bookingsController.js';


import { authenticateUser } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/createbooking', authenticateUser,createBookings);
router.get('/user/:userId',authenticateUser, getUserBookings);
router.delete('/:bookingId', authenticateUser,cancelBooking);

export default router;
