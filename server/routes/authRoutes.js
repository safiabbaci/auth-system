const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const authController = require("../controllers/authController");
const db = require("../config/db");

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password/:token", authController.resetPassword);
router.get("/dashboard", verifyToken, (req, res) => {
  db.query(
    "SELECT id, name, email, createdAt FROM users WHERE id = ?",
    [req.user.id],
    (err, rows) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          success: false,
          message: "Server Error",
        });
      }

      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      res.json({
        success: true,
        message: "Welcome to Dashboard",
        user: rows[0],
      });
    }
  );
});

module.exports = router;
