const Booking = require("../model/booking");

// Create Booking
exports.createBooking = async (req, res) => {
  try {
    const { date, time, service } = req.body;
    const booking = await Booking.create({
      user: req.user.id,
      date,
      time,
      service,
    });
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get User Bookings
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};