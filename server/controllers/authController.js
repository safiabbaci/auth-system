const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    User.findByEmail(email, async (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length > 0) {
        return res.status(400).json({
          success: false,
          message: "Email already exists",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      User.create(name, email, hashedPassword, (err) => {
        if (err) {
          return res.status(500).json(err);
        }

        res.status(201).json({
          success: true,
          message: "User Registered Successfully",
        });
      });
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and Password are required",
    });
  }

  User.findByEmail(email, async (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database Error",
      });
    }

    if (result.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  });
};

exports.forgotPassword = (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }

  User.findByEmail(email, async (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database Error",
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Email not found",
      });
    }

    const token = crypto.randomBytes(32).toString("hex");

    const expiry = new Date(Date.now() + 15 * 60 * 1000);

    User.saveResetToken(token, expiry, email, async (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      const resetLink = `http://localhost:5500/client/reset-password.html?token=${token}`;

      const html = `
                <h2>Password Reset</h2>

                <p>Click the button below to reset your password.</p>

                <a href="${resetLink}"
                   style="
                   background:#2563eb;
                   color:white;
                   padding:12px 20px;
                   text-decoration:none;
                   border-radius:6px;
                   ">
                   Reset Password
                </a>

                <p>This link expires in 15 minutes.</p>
            `;

      try {
        await sendEmail(email, "Password Reset", html);

        return res.json({
          success: true,
          message: "Password reset email sent",
        });
      } catch (error) {
        console.error("Email Error:", error);

        return res.status(500).json({
          success: false,
          message: "Failed to send email",
          error: error.message,
        });
      }
    });
  });
};

exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({
      success: false,
      message: "New password is required",
    });
  }

  User.findByResetToken(token, async (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database Error",
      });
    }

    if (result.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid or Expired Reset Link",
      });
    }

    const user = result[0];

    const isSamePassword = await bcrypt.compare(password, user.password);

    if (isSamePassword) {
      return res.status(400).json({
        success: false,
        message:
          "Please use a different password. New password cannot be the old password.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    User.updatePassword(hashedPassword, token, (err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to update password",
        });
      }

      res.json({
        success: true,
        message: "Password updated successfully",
      });
    });
  });
};
