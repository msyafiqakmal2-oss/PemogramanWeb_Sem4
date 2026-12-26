require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const busRoutes = require("./routes/busRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const externalRoutes = require("./routes/externalRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/buses", busRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/external", externalRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", app: "BusGo Pariwisata", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server BusGo Pariwisata berjalan di http://localhost:${PORT}`);
});
