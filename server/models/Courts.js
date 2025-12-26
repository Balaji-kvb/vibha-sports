// models/Courts.js
import mongoose from "mongoose";

const courtSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ["Court A", "Court B"], // optional but good for limiting
  },
  pricePerHour: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
const Court=mongoose.model("Court", courtSchema);
export default Court;