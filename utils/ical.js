const ics = require("ics");

exports.generateICal = (booking) => {
  const event = {
    title: "Parking Booking",
    start: [2025, 12, 8, 10, 0],
    end: [2025, 12, 8, 12, 0],
    description: `Slot: ${booking.slotNumber}`,
  };

  const { error, value } = ics.createEvent(event);
  return Buffer.from(value || "");
};
