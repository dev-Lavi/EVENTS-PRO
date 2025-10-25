import express from "express";
import Booking from "../models/Booking.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("📩 Received booking data:", req.body); // 👈 ADD THIS LINE

    const newBooking = new Booking({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      eventType: req.body["event-type"],
      eventDate: req.body["event-date"],
      guests: req.body.guests,
      budget: req.body.budget,
      message: req.body.message,
    });

    await newBooking.save();
    res.status(201).json({ success: true, message: "Booking submitted successfully!" });
  } catch (error) {
    console.error("❌ Error saving booking:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
