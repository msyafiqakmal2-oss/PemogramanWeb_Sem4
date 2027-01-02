const users = [
  { id: 1, username: "admin", password: "admin123", name: "Administrator", role: "admin" },
  { id: 2, username: "syafiq", password: "syafiq123", name: "Syafiq Akmal", role: "user" }
];

let nextUserId = 3;
function createUser({ username, password, name }) {
  const user = {
    id: nextUserId++,
    username: username.trim().toLowerCase(),
    password,
    name: name.trim(),
    role: "user"
  };
  users.push(user);
  return user;
}

const sessions = new Map(); // token -> user

const buses = [
  {
    id: 1,
    name: "Jetbus 5 SHD Luxury",
    category: "Big Bus",
    capacity: 50,
    pricePerDay: 3500000,
    rating: 4.9,
    facilities: ["AC Dingin", "WiFi", "Karaoke", "Toilet", "USB Charger", "Reclining Seat"],
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80",
    description: "Armada flagship nyaman untuk perjalanan jarak jauh, ziarah, dan study tour."
  },
  {
    id: 2,
    name: "Medium Bus Executive",
    category: "Medium Bus",
    capacity: 33,
    pricePerDay: 2200000,
    rating: 4.8,
    facilities: ["AC Dingin", "Smart TV", "Karaoke", "USB Charger", "Bagasi Luas"],
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80",
    description: "Pilihan ideal untuk rombongan kantor, keluarga besar, atau outing kampus."
  },
  {
    id: 3,
    name: "Toyota Hiace Premio VIP",
    category: "Minibus",
    capacity: 14,
    pricePerDay: 1400000,
    rating: 4.9,
    facilities: ["Captain Seat", "AC Double Blower", "Audio Bluetooth", "Air Mineral"],
    image: "https://images.pexels.com/photos/19548262/pexels-photo-19548262.jpeg",
    description: "Kabin lega dan lincah untuk wisata dalam kota maupun perjalanan eksekutif."
  },
  {
    id: 4,
    name: "Double Decker Sleeper",
    category: "Big Bus",
    capacity: 42,
    pricePerDay: 4800000,
    rating: 5.0,
    facilities: ["Sleeper Cabin", "WiFi", "Mini Pantry", "Toilet", "Personal Screen"],
    image: "https://images.pexels.com/photos/18000971/pexels-photo-18000971.jpeg",
    description: "Sensasi perjalanan kelas pertama dengan kabin tingkat yang tenang dan mewah."
  }
];

let nextBookingId = 3;
const bookings = [
  {
    id: 1,
    busId: 1,
    busName: "Jetbus 5 SHD Luxury",
    customerName: "Panitia Study Tour TI",
    phone: "081234567890",
    destination: "Yogyakarta - Malioboro",
    startDate: "2027-01-15",
    days: 3,
    passengers: 45,
    totalPrice: 10500000,
    status: "confirmed",
    notes: "Titik kumpul depan rektorat pukul 06.00 WIB",
    deletedAt: null,
    createdBy: "admin",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    busId: 2,
    busName: "Medium Bus Executive",
    customerName: "Keluarga Besar Ponorogo",
    phone: "085712345678",
    destination: "Batu - Malang",
    startDate: "2027-02-02",
    days: 2,
    passengers: 28,
    totalPrice: 4400000,
    status: "pending",
    notes: "Butuh kursi depan untuk lansia",
    deletedAt: null,
    createdBy: "syafiq",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

function createBooking(payload) {
  const now = new Date().toISOString();
  const booking = {
    id: nextBookingId++,
    ...payload,
    deletedAt: null,
    createdAt: now,
    updatedAt: now
  };
  bookings.push(booking);
  return booking;
}

module.exports = { users, createUser, sessions, buses, bookings, createBooking };
