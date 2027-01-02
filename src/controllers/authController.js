const crypto = require("crypto");
const { users, createUser, sessions } = require("../data/store");

function login(req, res) {
  const { username, password } = req.body || {};
  if (!username || !password || typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Username dan password wajib diisi." });
  }
  if (username.trim().length < 3 || password.length < 6) {
    return res.status(400).json({ message: "Username minimal 3 karakter dan password minimal 6 karakter." });
  }

  const user = users.find((u) => u.username === username.trim().toLowerCase() && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Username atau password salah." });
  }

  const secret = process.env.SESSION_SECRET || "default_dev_secret";
  const token = crypto
    .createHmac("sha256", secret)
    .update(`${user.id}:${Date.now()}:${crypto.randomBytes(8).toString("hex")}`)
    .digest("hex");

  const safeUser = {
    id: user.id,
    username: user.username,
    name: user.name,
    role: user.role || (user.username === "admin" ? "admin" : "user")
  };

  sessions.set(token, safeUser);
  res.status(200).json({ token, user: safeUser });
}

function logout(req, res) {
  if (req.token) sessions.delete(req.token);
  res.status(200).json({ message: "Logout berhasil." });
}

function me(req, res) {
  res.status(200).json({ user: req.user });
}

// POST /api/auth/register
function register(req, res) {
  const username = (req.body.username || "").trim().toLowerCase();
  const password = req.body.password || "";
  const name = (req.body.name || "").trim();

  if (name.length < 3) {
    return res.status(400).json({ message: "Nama lengkap minimal 3 karakter." });
  }
  if (username.length < 3) {
    return res.status(400).json({ message: "Username minimal 3 karakter." });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: "Password minimal 6 karakter." });
  }
  if (users.some((u) => u.username === username)) {
    return res.status(409).json({ message: "Username sudah terdaftar, silakan pakai yang lain." });
  }

  const newUser = createUser({ username, password, name });
  res.status(201).json({
    message: "Akun berhasil dibuat! Silakan login.",
    data: { id: newUser.id, username: newUser.username, name: newUser.name, role: newUser.role }
  });
}

// GET /api/auth/users (Khusus Admin untuk memantau user)
function listUsers(req, res) {
  if (!req.user || (req.user.role !== "admin" && req.user.username !== "admin")) {
    return res.status(403).json({ message: "Akses ditolak. Hanya admin yang bisa melihat daftar user." });
  }

  // Kirim tanpa password
  const safeUsers = users.map((u) => ({
    id: u.id,
    username: u.username,
    name: u.name,
    role: u.role || (u.username === "admin" ? "admin" : "user")
  }));
  res.status(200).json({ data: safeUsers });
}

module.exports = { login, logout, me, register, listUsers };