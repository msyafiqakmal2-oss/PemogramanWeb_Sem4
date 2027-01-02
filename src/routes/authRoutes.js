const express = require("express");
const router = express.Router();
const { login, logout, register, listUsers } = require("../controllers/authController");
const { requireAuth } = require("../middleware/authMiddleware"); // sesuaikan nama middleware jika berbeda

router.post("/login", login);
router.post("/logout", logout);
router.post("/register", register);
router.get("/users", requireAuth, listUsers);

module.exports = router;