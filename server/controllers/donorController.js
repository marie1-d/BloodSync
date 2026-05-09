const db = require("../config/db");

// GET /api/donors
const getDonorCount = (req, res) => {
  db.query("SELECT COUNT(*) as total FROM donors", (err, results) => {
    if (err)
      return res.status(500).json({ success: false, message: "DB error" });
    res.json(results[0]);
  });
};

module.exports = { getDonorCount };
