import {Booking} from '../models/SlotBookings.js';
import User from '../models/Users.js';
import Court from '../models/Courts.js';

export const getAnalyticsData = async (req, res) => {
  try {
    const [completedBookings, paidBookings, totalUsers, totalCourts] = await Promise.all([
      Booking.find({ status: 'completed' }),
      Booking.find({ paymentStatus: 'paid' }),
      User.countDocuments(),
      Court.countDocuments()
    ]);

    const totalRevenue = paidBookings.reduce((acc, b) => acc + (b.price || 0), 0);
    const totalBookings = completedBookings.length;

    res.json({
      totalRevenue: totalRevenue.toFixed(2),
      totalBookings,
      totalUsers,
      totalCourts
    });
  } catch (err) {
    console.error('Analytics Error:', err);
    res.status(500).json({ message: 'Failed to fetch analytics data' });
  }
};
