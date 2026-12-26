const { buses, bookings, createBooking } = require("../data/store");

const VALID_STATUSES = ["pending", "confirmed", "completed"];

function validateBookingPayload(body, isUpdate = false) {
  const errors = [];
  const busId = Number(body.busId);
  const bus = buses.find((b) => b.id === busId);

  if (!isUpdate || body.busId !== undefined) {
    if (!bus) errors.push("Armada bus yang dipilih tidak valid.");
  }

  if (!isUpdate || body.customerName !== undefined) {
    const name = typeof body.customerName === "string" ? body.customerName.trim() : "";
    if (name.length < 3) errors.push("Nama penyewa minimal 3 karakter.");
  }

  if (!isUpdate || body.phone !== undefined) {
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    if (!/^08\d{8,12}$/.test(phone)) errors.push("No. HP/WhatsApp harus diawali 08 (10-14 digit).");
  }

  if (!isUpdate || body.destination !== undefined) {
    const dest = typeof body.destination === "string" ? body.destination.trim() : "";
    if (dest.length < 3) errors.push("Tujuan wisata wajib diisi.");
  }

  if (!isUpdate || body.startDate !== undefined) {
    if (!body.startDate || Number.isNaN(Date.parse(body.startDate))) {
      errors.push("Tanggal berangkat tidak valid.");
    }
  }

  if (!isUpdate || body.days !== undefined) {
    const days = Number(body.days);
    if (!Number.isInteger(days) || days < 1 || days > 30) {
      errors.push("Durasi sewa harus antara 1 hingga 30 hari.");
    }
  }

  if (!isUpdate || body.passengers !== undefined) {
    const pax = Number(body.passengers);
    if (!Number.isInteger(pax) || pax < 1) {
      errors.push("Jumlah penumpang minimal 1 orang.");
    } else if (bus && pax > bus.capacity) {
      errors.push(`Jumlah penumpang melebihi kapasitas ${bus.name} (${bus.capacity} kursi).`);
    }
  }

  if (body.status !== undefined && !VALID_STATUSES.includes(body.status)) {
    errors.push("Status booking tidak valid.");
  }

  return { errors, bus };
}

// GET /api/bookings?includeDeleted=false
function listBookings(req, res) {
  const includeDeleted = req.query.includeDeleted === "true";
  const result = includeDeleted
    ? bookings.filter((b) => b.deletedAt !== null)
    : bookings.filter((b) => b.deletedAt === null);
  res.status(200).json({ data: result });
}

// POST /api/bookings
function addBooking(req, res) {
  const { errors, bus } = validateBookingPayload(req.body || {}, false);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(" "), errors });
  }
  const days = Number(req.body.days);
  const booking = createBooking({
    busId: bus.id,
    busName: bus.name,
    customerName: req.body.customerName.trim(),
    phone: req.body.phone.trim(),
    destination: req.body.destination.trim(),
    startDate: req.body.startDate,
    days,
    passengers: Number(req.body.passengers),
    totalPrice: bus.pricePerDay * days,
    status: req.body.status || "pending",
    notes: (req.body.notes || "").trim(),
    createdBy: req.user.username
  });
  res.status(201).json({ message: "Pemesanan bus berhasil dibuat!", data: booking });
}

// PUT /api/bookings/:id
function updateBooking(req, res) {
  const id = Number(req.params.id);
  const booking = bookings.find((b) => b.id === id && b.deletedAt === null);
  if (!booking) return res.status(404).json({ message: "Data pemesanan tidak ditemukan." });

  const merged = { ...booking, ...(req.body || {}) };
  const { errors, bus } = validateBookingPayload(merged, true);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors.join(" "), errors });
  }

  booking.busId = bus.id;
  booking.busName = bus.name;
  booking.customerName = merged.customerName.trim();
  booking.phone = merged.phone.trim();
  booking.destination = merged.destination.trim();
  booking.startDate = merged.startDate;
  booking.days = Number(merged.days);
  booking.passengers = Number(merged.passengers);
  booking.totalPrice = bus.pricePerDay * booking.days;
  booking.status = merged.status;
  booking.notes = (merged.notes || "").trim();
  booking.updatedAt = new Date().toISOString();

  res.status(200).json({ message: "Data pemesanan berhasil diperbarui.", data: booking });
}

// DELETE /api/bookings/:id -> SOFT DELETE
function softDeleteBooking(req, res) {
  const id = Number(req.params.id);
  const booking = bookings.find((b) => b.id === id && b.deletedAt === null);
  if (!booking) return res.status(404).json({ message: "Data tidak ditemukan atau sudah dibatalkan." });
  booking.deletedAt = new Date().toISOString();
  booking.updatedAt = booking.deletedAt;
  res.status(200).json({ message: "Pemesanan dipindahkan ke Sampah (soft delete).", data: booking });
}

// PATCH /api/bookings/:id/restore -> RESTORE
function restoreBooking(req, res) {
  const id = Number(req.params.id);
  const booking = bookings.find((b) => b.id === id && b.deletedAt !== null);
  if (!booking) return res.status(404).json({ message: "Data tidak ditemukan di Sampah." });
  booking.deletedAt = null;
  booking.updatedAt = new Date().toISOString();
  res.status(200).json({ message: "Pemesanan berhasil dipulihkan.", data: booking });
}

module.exports = { listBookings, addBooking, updateBooking, softDeleteBooking, restoreBooking };
