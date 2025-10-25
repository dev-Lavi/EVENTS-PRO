import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  eventType: { type: String, required: true },
  eventDate: String,
  guests: Number,
  budget: String,
  message: String,
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
