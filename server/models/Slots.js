import mongoose from 'mongoose';

// Slot Schema
const slotSchema = new mongoose.Schema({
  _id: String, // e.g., "06:00-07:00"
  startTime: String, // e.g., "06:00"
  endTime: String, // e.g., "07:00"
  type: String, // "1 hr" or "1.5 hr"
  totalBookedCount: { type: Number, default: 0 } // For analytics
}, { _id: false });

slotSchema.index({ type: 1 });
const Slot = mongoose.model('Slot', slotSchema);



export { Slot};