import { Booking } from '../models/SlotBookings.js';
import { Slot } from '../models/Slots.js';
import User from '../models/Users.js';
import moment from 'moment';
import { sendBookingConfirmation, sendCancellationEmail } from '../utils/sendEmail.js';

// Format date helper
const formatDateToDB = (dateStr) => {
  try {
    const date = moment(dateStr, ['ddd MMM DD YYYY', 'YYYY-MM-DD'], true);
    if (!date.isValid()) {
      throw new Error('Invalid date format. Use "Fri Jun 27 2025" or "YYYY-MM-DD"');
    }
    return date.format('YYYY-MM-DD');
  } catch (error) {
    throw new Error(`Date conversion error: ${error.message}`);
  }
};

export const createBookings = async (req, res) => {
  try {
    const { userId, selectedSlots, bookingDate, court, type, totalPrice } = req.body;

    if (!userId || !selectedSlots || selectedSlots.length === 0 || !bookingDate || !court || !type || totalPrice == null) {
      return res.status(400).json({ message: 'Missing required fields.' });
    }

    if (!['1 hr', '1.5 hr'].includes(type)) {
      return res.status(400).json({ message: 'Invalid slot type.' });
    }

    if (!['Court A', 'Court B'].includes(court)) {
      return res.status(400).json({ message: 'Invalid court.' });
    }

    const formattedDate = formatDateToDB(bookingDate);
    const slotIds = selectedSlots.map((slot) => slot._id);

    const existing = await Booking.find({
      slotId: { $in: slotIds },
      bookingDate: formattedDate,
      court,
      status: { $in: ['booked', 'completed'] },
    });

    if (existing.length > 0) {
      return res.status(409).json({
        message: 'Some slots are already booked.',
        conflictSlots: existing.map((b) => b.slotId),
      });
    }

    const bookingsToInsert = selectedSlots.map((slot) => ({
      userId,
      slotId: slot._id,
      bookingDate: formattedDate,
      court,
      type,
      price: totalPrice / selectedSlots.length,
      paymentStatus: 'pending',
      status: 'booked',
    }));

    const createdBookings = await Booking.insertMany(bookingsToInsert);

    // Get user details for email
    const user = await User.findById(userId);

    // Send confirmation email
    if (user && user.email) {
      try {
        await sendBookingConfirmation(user.email, user.name, {
          court,
          date: formattedDate,
          slots: selectedSlots,
          type,
          totalPrice,
          bookingId: createdBookings[0].bookingId || createdBookings[0]._id,
        });
      } catch (emailError) {
        console.error('Failed to send confirmation email:', emailError);
        // Continue even if email fails
      }
    }

    return res.status(201).json({
      message: 'Booking successful!',
      bookings: createdBookings,
    });
  } catch (error) {
    console.error('Booking error:', error.message);
    return res.status(500).json({ message: 'Something went wrong.', error: error.message });
  }
};


export const getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    console.log('Fetching bookings for user:', userId);

    const bookings = await Booking.find({ userId });

    // Get all slotIds from bookings
    const slotIds = bookings.map(b => b.slotId);

    // Fetch slot info for these slotIds
    const slots = await Slot.find({ _id: { $in: slotIds } });

    // Create a map for quick lookup
    const slotMap = {};
    slots.forEach(slot => {
      slotMap[slot._id] = slot;
    });

    // Merge slot data with bookings
    const enrichedBookings = bookings.map((booking) => {
      const slot = slotMap[booking.slotId] || {};
      return {
        ...booking._doc,
        startTime: slot.startTime || '',
        endTime: slot.endTime || '',
      };
    });

    res.status(200).json(enrichedBookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findOne({ bookingId });

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status !== 'booked') {
      return res.status(400).json({ message: 'Only booked slots can be cancelled' });
    }

    const now = new Date();

    // Combine bookingDate and slot start time into one Date object
    const [startTime] = booking.slotId.split('-'); // e.g., "06:00"
    const slotDateTime = new Date(`${booking.bookingDate} ${startTime}`);

    const isToday = now.toDateString() === slotDateTime.toDateString();
    const hoursDiff = (slotDateTime - now) / (1000 * 60 * 60);

    // If booking is today, allow cancel only if more than 2 hours left
    if (isToday && hoursDiff < 2) {
      return res.status(400).json({
        message: 'You can only cancel today\'s slot at least 2 hours before the start time.',
      });
    }

    // Get slot details
    const slot = await Slot.findOne({ _id: booking.slotId });

    // Get user details for email
    const user = await User.findById(booking.userId);

    booking.status = 'cancelled';
    await booking.save();

    // Send cancellation email
    if (user && user.email && slot) {
      try {
        await sendCancellationEmail(user.email, user.name, {
          court: booking.court,
          date: booking.bookingDate,
          slots: [{ startTime: slot.startTime, endTime: slot.endTime }],
          type: booking.type,
          bookingId: booking.bookingId || booking._id,
        });
      } catch (emailError) {
        console.error('Failed to send cancellation email:', emailError);
        // Continue even if email fails
      }
    }

    res.status(200).json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error cancelling booking', error: error.message });
  }
};
