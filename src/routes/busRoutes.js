const express = require("express");
const { listBuses } = require("../controllers/busController");

const router = express.Router();
router.get("/", listBuses);

module.exports = router;
