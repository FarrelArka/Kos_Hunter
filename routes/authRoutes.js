const express = require("express");
const {
  register,
  login,
  checkSession,
  logout,
} = require("../controllers/authController");
const { verifyAuth } = require("../middlewares/authMiddleware");

const router = express.Router();

// ✅ Routes tanpa login
router.post("/register", register);
router.post("/login", login);
router.get("/check-session", checkSession);
router.post("/logout", logout);
// ✅ Route untuk cek isi session
router.get("/debug-session", (req, res) => {
  res.json({ session: req.session });
});
// ✅ Contoh route yang butuh login
router.get("/dashboard", verifyAuth, (req, res) => {
  res.json({ msg: `Selamat datang, ${req.user.name || "User"}` });
});

module.exports = router;
