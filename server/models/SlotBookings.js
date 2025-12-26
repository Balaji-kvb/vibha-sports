import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

// Booking Schema
const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, unique: true, default: uuidv4 },

  userId: { type: String, required: true },

  slotId: { type: String, required: true },
  
  bookingDate: { type: String, required: true }, 
  
  court: { type: String, required: true }, 

  type: { type: String, enum: ['1 hr', '1.5 hr'], required: true }, 

  price: { type: Number, required: true },

  paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },

  status: { type: String, enum: ['booked', 'cancelled', 'completed'], default: 'booked' }
  
});

// Indexes for efficient queries
bookingSchema.index({ slotId: 1, bookingDate: 1, court: 1, type: 1, status: 1 });

const Booking = mongoose.model('Booking', bookingSchema);

export { Booking };