const db = require("../config/db");

const User = {
  findByEmail(email, callback) {
    db.query("SELECT * FROM users WHERE email = ?", [email], callback);
  },

  create(name, email, password, callback) {
    db.query(
      "INSERT INTO users(name,email,password) VALUES(?,?,?)",
      [name, email, password],
      callback,
    );
  },

  saveResetToken(token, expiry, email, callback) {
    db.query(
      "UPDATE users SET reset_token=?, reset_token_expiry=? WHERE email=?",
      [token, expiry, email],
      callback,
    );
  },

  findByResetToken(token, callback) {
    db.query("SELECT * FROM users WHERE reset_token=?", [token], callback);
  },

  updatePassword(password, token, callback) {
    db.query(
      `UPDATE users
             SET password=?,
                 reset_token=NULL,
                 reset_token_expiry=NULL
             WHERE reset_token=?`,
      [password, token],
      callback,
    );
  },
  
  findByResetToken(token, callback) {
    db.query(
      `SELECT * FROM users
         WHERE reset_token = ?
         AND reset_token_expiry > NOW()`,
      [token],
      callback,
    );
  },

  updatePassword(password, token, callback) {
    db.query(
      `UPDATE users
         SET password = ?,
             reset_token = NULL,
             reset_token_expiry = NULL
         WHERE reset_token = ?`,
      [password, token],
      callback,
    );
  },
};

module.exports = User;
