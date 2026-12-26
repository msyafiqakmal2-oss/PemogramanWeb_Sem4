const express = require("express");
const {
  listBookings,
  addBooking,
  updateBooking,
  softDeleteBooking,
  restoreBooking
} = require("../controllers/bookingController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();
router.use(requireAuth);

router.get("/", listBookings);
router.post("/", addBooking);
router.put("/:id", updateBooking);
router.delete("/:id", softDeleteBooking);
router.patch("/:id/restore", restoreBooking);

module.exports = router;
