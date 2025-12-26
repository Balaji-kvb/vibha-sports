import { Booking } from '../models/SlotBookings.js';
import { Slot } from '../models/Slots.js';
import User from '../models/Users.js';
import { sendPaymentConfirmation } from '../utils/sendEmail.js';

// GET /api/admin/bookings
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().lean();

    const userIds = [...new Set(bookings.map(b => b.userId))];
    const slotIds = [...new Set(bookings.map(b => b.slotId))];

    // Fetch users and slots
    const users = await User.find({ _id: { $in: userIds } }).lean();
    const slots = await Slot.find({ _id: { $in: slotIds } }).lean();

    // Create lookup maps
    const userMap = Object.fromEntries(users.map(u => [u._id.toString(), u]));
    const slotMap = Object.fromEntries(slots.map(s => [s._id, s]));

    // Transform enriched bookings
    const enrichedBookings = bookings.map(b => ({
      bookingId: b.bookingId,
      userName: userMap[b.userId]?.name || 'Unknown',
      userPhone: userMap[b.userId]?.phone || 'Unknown',
      court: b.court,
      slotStartTime: slotMap[b.slotId]?.startTime || 'NA',
      slotEndTime: slotMap[b.slotId]?.endTime || 'NA',
      //slotTime: `${ slotMap[b.slotId]?.startTime || 'NA' } - ${ slotMap[b.slotId]?.endTime || 'NA' } `,
      price: b.price,
      bookingDate: b.bookingDate,
      paymentStatus: b.paymentStatus,
      status: b.status,
    }));

    res.status(200).json(enrichedBookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};



export const deleteBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const deleted = await Booking.findOneAndDelete({ bookingId });

    if (!deleted) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json({ message: 'Booking deleted successfully' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};




export const bulkCompleteBookings = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0]; // e.g., '2025-06-27'

    // Step 1: Get bookings where date < today or today with past time
    const allBookings = await Booking.find({
      status: { $ne: 'cancelled' },
    });

    const now = new Date();

    // Step 2: Filter bookings that are in the past
    const pastBookings = allBookings.filter((booking) => {
      const bookingDate = new Date(booking.bookingDate);
      if (bookingDate < now) return true;
      if (bookingDate.toISOString().split('T')[0] === today) {
        const slotHour = parseInt(booking.slotId.split(':')[0], 10);
        return slotHour < now.getHours(); // past hour
      }
      return false;
    });

    const bookingIdsToUpdate = pastBookings.map((b) => b._id);

    // Step 3: Update status to 'completed'
    await Booking.updateMany(
      { _id: { $in: bookingIdsToUpdate } },
      { $set: { status: 'completed' } }
    );

    // Step 4: Re-fetch updated bookings
    const updatedBookings = await Booking.find({ _id: { $in: bookingIdsToUpdate } });

    // Step 5: Fetch user and slot info
    const userIds = [...new Set(updatedBookings.map((b) => b.userId))];
    const slotIds = [...new Set(updatedBookings.map((b) => b.slotId))];

    const users = await User.find({ _id: { $in: userIds } });
    const slots = await Slot.find({ _id: { $in: slotIds } });

    const userMap = Object.fromEntries(users.map((u) => [u._id.toString(), u]));
    const slotMap = Object.fromEntries(slots.map((s) => [s._id, s]));

    // Step 6: Enrich
    const enrichedBookings = updatedBookings.map((b) => ({
      bookingId: b.bookingId,
      userName: userMap[b.userId]?.name || 'Unknown',
      userPhone: userMap[b.userId]?.phone || 'Unknown',
      court: b.court,
      price: b.price,
      slotStartTime: slotMap[b.slotId]?.startTime || 'NA',
      slotEndTime: slotMap[b.slotId]?.endTime || 'NA',
      bookingDate: b.bookingDate,
      paymentStatus: b.paymentStatus,
      status: b.status,
    }));

    return res.status(200).json(enrichedBookings);
  } catch (err) {
    console.error('Bulk complete failed:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};


export const updateBookingField = async (req, res) => {
  const { id } = req.params;
  const { field, value } = req.body;

  try {
    const allowedFields = ['paymentStatus', 'status'];
    if (!allowedFields.includes(field)) {
      return res.status(400).json({ message: 'Invalid field update' });
    }

    const updated = await Booking.findOneAndUpdate(
      { bookingId: id },
      { [field]: value },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Send payment confirmation email if payment status changed to 'paid'
    if (field === 'paymentStatus' && value === 'paid') {
      const user = await User.findById(updated.userId);
      const slot = await Slot.findOne({ _id: updated.slotId });

      if (user && user.email && slot) {
        try {
          await sendPaymentConfirmation(user.email, user.name, {
            court: updated.court,
            date: updated.bookingDate,
            slots: [{ startTime: slot.startTime, endTime: slot.endTime }],
            type: updated.type,
            totalPrice: updated.price,
            bookingId: updated.bookingId || updated._id,
          });
        } catch (emailError) {
          console.error('Failed to send payment confirmation email:', emailError);
          // Continue even if email fails
        }
      }
    }

    res.json({ message: 'Booking updated', updated });
  } catch (err) {
    console.error('Update failed:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


