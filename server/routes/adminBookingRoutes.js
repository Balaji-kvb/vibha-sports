import express from 'express';

const router = express.Router();
import { getAllBookings, deleteBooking, bulkCompleteBookings,updateBookingField } from '../controllers/adminBookingsController.js';


router.delete('/bookings/:bookingId', deleteBooking); 


router.get('/bookings', getAllBookings);


router.put('/bulk-complete', bulkCompleteBookings);


router.put('/bookings/:id', updateBookingField);


export default router;