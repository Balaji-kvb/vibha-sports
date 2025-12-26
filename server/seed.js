import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { Slot } from './models/Slots.js';
import Court from './models/Courts.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI;

// Generate time slots
const generateSlots = () => {
    const slots = [];

    // 1 hour slots: 6:00 AM to 11:00 PM (last slot starts at 10:30 PM)
    for (let hour = 6; hour <= 22; hour++) {
        const startHour = hour.toString().padStart(2, '0');
        const endHour = (hour + 1).toString().padStart(2, '0');

        slots.push({
            _id: `${startHour}:00-${endHour}:00`,
            startTime: `${startHour}:00`,
            endTime: `${endHour}:00`,
            type: '1 hr',
            totalBookedCount: 0
        });
    }

    // 1.5 hour slots: 6:00 AM to 10:00 PM (last slot ends at 11:30 PM)
    for (let hour = 6; hour <= 22; hour++) {
        const startHour = hour.toString().padStart(2, '0');
        const endHour = hour + 1;
        const endMinute = 30;

        const endTimeStr = endHour >= 24
            ? `00:${endMinute.toString().padStart(2, '0')}`
            : `${endHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}`;

        slots.push({
            _id: `${startHour}:00-${endTimeStr}`,
            startTime: `${startHour}:00`,
            endTime: endTimeStr,
            type: '1.5 hr',
            totalBookedCount: 0
        });
    }

    return slots;
};

// Seed the database
const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await Slot.deleteMany({});
        await Court.deleteMany({});
        console.log('🗑️  Cleared existing slots and courts');

        // Insert slots
        const slots = generateSlots();
        await Slot.insertMany(slots);
        console.log(`✅ Inserted ${slots.length} slots`);

        // Insert courts
        const courts = [
            { name: 'Court A', pricePerHour: 500 },
            { name: 'Court B', pricePerHour: 600 }
        ];
        await Court.insertMany(courts);
        console.log(`✅ Inserted ${courts.length} courts`);

        console.log('\n🎉 Database seeded successfully!');
        console.log('\n📊 Summary:');
        console.log(`   - Total Slots: ${slots.length}`);
        console.log(`   - 1 hr slots: ${slots.filter(s => s.type === '1 hr').length}`);
        console.log(`   - 1.5 hr slots: ${slots.filter(s => s.type === '1.5 hr').length}`);
        console.log(`   - Courts: ${courts.length}`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
