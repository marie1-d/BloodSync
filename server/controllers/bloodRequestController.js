const db = require("../config/db");

// POST /api/blood-request
const createRequest = (req, res) => {
  const {
    patientName,
    patientAge,
    patientGender,
    patientEmail,
    patientAddress,
    dateRequested,
    requestedBloodType,
    patientCondition,
    urgency,
    hospital,
    doctorName,
    additionalInfo,
  } = req.body;

  if (
    !patientName ||
    !patientAge ||
    !patientGender ||
    !patientEmail ||
    !patientAddress ||
    !dateRequested ||
    !requestedBloodType ||
    !patientCondition ||
    !urgency ||
    !hospital ||
    !doctorName ||
    !additionalInfo
  ) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  const sql = `
    INSERT INTO blood_requests
      (patientName, patientAge, patientGender, patientEmail, patientAddress,
       dateRequested, requestedBloodType, patientCondition,
       urgency, hospital, doctorName, additionalInfo)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      patientName,
      parseInt(patientAge),
      patientGender,
      patientEmail,
      patientAddress,
      dateRequested,
      requestedBloodType,
      patientCondition,
      urgency,
      hospital,
      doctorName,
      additionalInfo,
    ],
    (err) => {
      if (err) {
        console.error("DB Insert Error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Database error" });
      }
      res.json({ success: true, message: "Blood request submitted!" });
    }
  );
};

// GET /api/blood-request
const getAllRequests = (req, res) => {
  const sql = "SELECT * FROM blood_requests ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    res.json(results);
  });
};

// POST /api/blood-request/accept/:id
const acceptRequest = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM blood_requests WHERE id = ?",
    [id],
    (err, results) => {
      if (err)
        return res.status(500).json({ success: false, message: "DB error" });
      if (results.length === 0)
        return res
          .status(404)
          .json({ success: false, message: "Request not found" });

      const request = results[0];

      const donorSql = `
      INSERT INTO donors (name, age, gender, bloodType, email, hospital)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

      db.query(
        donorSql,
        [
          request.patientName,
          request.patientAge,
          request.patientGender,
          request.requestedBloodType,
          request.patientEmail,
          request.hospital,
        ],
        (err2) => {
          if (err2)
            return res
              .status(500)
              .json({ success: false, message: "DB error adding donor" });

          db.query(
            "DELETE FROM blood_requests WHERE id = ?",
            [id],
            (err3) => {
              if (err3)
                return res
                  .status(500)
                  .json({ success: false, message: "DB error deleting request" });
              res.json({
                success: true,
                message: "Request accepted and added to donors",
              });
            }
          );
        }
      );
    }
  );
};

// DELETE /api/blood-request/:id
const deleteRequest = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM blood_requests WHERE id = ?", [id], (err) => {
    if (err)
      return res
        .status(500)
        .json({ success: false, message: "DB error deleting request" });
    res.json({ success: true, message: "Request deleted" });
  });
};

module.exports = { createRequest, getAllRequests, acceptRequest, deleteRequest };
