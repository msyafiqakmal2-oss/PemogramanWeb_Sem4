const crypto = require("crypto");
const { users, sessions } = require("../data/store");

function login(req, res) {
  const { username, password } = req.body || {};
  if (!username || !password || typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Username dan password wajib diisi." });
  }
  if (username.trim().length < 3 || password.length < 6) {
    return res.status(400).json({ message: "Username minimal 3 karakter dan password minimal 6 karakter." });
  }

  const user = users.find((u) => u.username === username.trim() && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Username atau password salah." });
  }

  const secret = process.env.SESSION_SECRET || "default_dev_secret";
  const token = crypto
    .createHmac("sha256", secret)
    .update(`${user.id}:${Date.now()}:${crypto.randomBytes(8).toString("hex")}`)
    .digest("hex");

  const safeUser = { id: user.id, username: user.username, name: user.name };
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

module.exports = { login, logout, me };
