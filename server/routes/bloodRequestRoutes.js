const express = require("express");
const router = express.Router();
const {
  createRequest,
  getAllRequests,
  acceptRequest,
  deleteRequest,
} = require("../controllers/bloodRequestController");

router.post("/", createRequest);
router.get("/", getAllRequests);
router.post("/accept/:id", acceptRequest);
router.delete("/:id", deleteRequest);

module.exports = router;
