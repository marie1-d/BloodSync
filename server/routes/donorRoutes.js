const express = require("express");
const router = express.Router();
const { getDonorCount } = require("../controllers/donorController");

router.get("/", getDonorCount);

module.exports = router;
