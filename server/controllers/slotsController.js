import { Slot } from '../models/Slots.js';
import { Booking } from '../models/SlotBookings.js';

// Convert time to minutes for overlap checks
const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes + (hours >= 24 ? 24 * 60 : 0);
};

// Fetch available, non-overlapping slots
export const getAvailableSlots = async (req, res) => {
  const { date, court, type } = req.query;

  try {
    // Normalize inputs
    const normalizedCourt = court?.trim();
    const normalizedType = type?.trim();

    // Validate slot type
    if (!['1 hr', '1.5 hr'].includes(normalizedType)) {
      return res.status(400).json({ error: 'Invalid slot type. Use "1 hr" or "1.5 hr"' });
    }

    // Validate court name
    if (!['Court A', 'Court B'].includes(normalizedCourt)) {
      return res.status(400).json({ error: 'Invalid court. Use "Court A" or "Court B"' });
    }

    // Validate date format (YYYY-MM-DD)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ error: 'Invalid date format. Use YYYY-MM-DD' });
    }

    // Check if selected date is today
    const todayDateStr = new Date().toISOString().split('T')[0];
    const isToday = date === todayDateStr;

    // Get current time in minutes (if today)
    const currentMinutes = isToday ? timeToMinutes(new Date().toTimeString().slice(0, 5)) : 0;

    // Apply a 15-minute buffer (skip slots that start in next 15 mins)
    const bufferMinutes = 15;

    // Fetch booked slots for this court & date
    const bookings = await Booking.find({
      bookingDate: date,
      court: normalizedCourt,
      status: 'booked',
    }).select('slotId');

    const bookedSlotIds = bookings.map((b) => b.slotId);

    // Get all slots for this duration type
    const allSlots = await Slot.find({ type: normalizedType }).lean();

    // Fetch details of booked slots (for overlap check)
    const bookedSlots = await Slot.find({ _id: { $in: bookedSlotIds } }).lean();

    // Filter available slots
    const availableSlots = allSlots.filter((slot) => {
      const slotStart = timeToMinutes(slot.startTime);
      const slotEnd = timeToMinutes(slot.endTime);

      // ✅ Skip slot if it's today & starts in past or within buffer
      if (isToday && slotStart <= currentMinutes + bufferMinutes) {
        return false;
      }

      // ❌ Already booked
      if (bookedSlotIds.includes(slot._id)) {
        return false;
      }

      // ❌ Overlap with any booked slot
      for (const bookedSlot of bookedSlots) {
        const bookedStart = timeToMinutes(bookedSlot.startTime);
        const bookedEnd = timeToMinutes(bookedSlot.endTime);
        if (slotStart < bookedEnd && slotEnd > bookedStart) {
          return false;
        }
      }

      // ✅ Slot is available
    
      return true;
    });
    console.log('Available slots:', availableSlots);
    res.json(availableSlots);

  } catch (err) {
    console.error('Slot fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch slots: ' + err.message });
  }
};

export default getAvailableSlots;