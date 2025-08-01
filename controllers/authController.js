const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.register = async (req, res) => {
  console.log("🔥 Register kena hit");
  console.log("📦 Body:", req.body);

  try {
    const { name, email, password, role } = req.body;

    // ✅ Validasi input
    if (!name || !email || !password || !role) {
      return res.status(400).json({ msg: "Semua field wajib diisi" });
    }

    // ✅ Validasi role (harus society/owner)
    if (!["society", "owner"].includes(role)) {
      return res.status(400).json({
        msg: "Role tidak valid. Gunakan 'society' atau 'owner'.",
      });
    }

    // ✅ Cek apakah email sudah ada
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ msg: "Email sudah terdaftar" });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Simpan user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    return res.status(201).json({
      msg: "Register sukses",
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("❌ Error Register:", err);
    return res.status(500).json({ msg: "Terjadi kesalahan", error: err.message });
  }
};

exports.login = async (req, res) => {
  console.log("🔥 Login kena hit");
  console.log("📦 Body:", req.body);

  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ msg: "Email dan password wajib diisi" });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ msg: "User tidak ditemukan" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Password salah" });

    // ✅ Simpan session
      req.session.user = { id: user.id, name: user.name, role: user.role };
      await req.session.save?.(); // 🔹 tambahkan ini

    // ✅ Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // ✅ Simpan token di cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      maxAge: 1000 * 60 * 60,
    });

    return res.json({
      msg: "Login sukses",
      token,
      user: req.session.user,
    });
  } catch (err) {
    console.error("❌ Error Login:", err);
    return res.status(500).json({ msg: "Terjadi kesalahan", error: err.message });
  }
};

exports.checkSession = (req, res) => {
  if (req.session.user) {
    return res.json({ loggedIn: true, user: req.session.user });
  }
  return res.json({ loggedIn: false });
};

exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ msg: "Logout gagal" });
    res.clearCookie("connect.sid");
    res.clearCookie("token");
    return res.json({ msg: "Logout berhasil" });
  });
};
