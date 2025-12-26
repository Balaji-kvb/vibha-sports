import express from 'express';
import  getAvailableSlots  from '../controllers/slotsController.js';
const router = express.Router();

// Route to get available slots
router.get('/available', getAvailableSlots);

// Export the router
export default router;