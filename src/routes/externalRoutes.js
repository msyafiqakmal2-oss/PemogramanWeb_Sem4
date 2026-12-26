const express = require("express");
const { getTravelQuote } = require("../controllers/externalController");

const router = express.Router();
router.get("/quote", getTravelQuote);

module.exports = router;
