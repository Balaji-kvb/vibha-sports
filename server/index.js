// index.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { connectDB } from './config/database.js';
import authRoutes from './routes/authRoutes.js'
import slotsRoutes from './routes/slotsRoutes.js';
import courtsRoutes from './routes/courtsRoutes.js';
import createBookings from './routes/BookingsRoutes.js';
import adminBookingRoutes from './routes/adminBookingRoutes.js';
import adminUserRoutes from './routes/adminUserRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.status(200).send("working bro....!");
});


app.use('/api/auth', authRoutes);

app.use('/api/slots', slotsRoutes);

app.use("/api", courtsRoutes);


app.use('/api/bookings', createBookings);


app.use('/api/admin', adminBookingRoutes);


app.use('/api/admin/users', adminUserRoutes);



app.use('/api/admin/analytics', analyticsRoutes);


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
