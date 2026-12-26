const { sessions } = require("../data/store");

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Silakan login terlebih dahulu untuk melakukan aksi ini." });
  }
  const token = authHeader.slice(7).trim();
  const user = sessions.get(token);
  if (!user) {
    return res.status(401).json({ message: "Sesi tidak valid atau sudah berakhir." });
  }
  req.user = user;
  req.token = token;
  next();
}

module.exports = { requireAuth };
