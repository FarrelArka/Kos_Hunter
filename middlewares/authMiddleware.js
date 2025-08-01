const jwt = require("jsonwebtoken");

// ✅ Middleware hybrid: bisa pakai session ATAU JWT
exports.verifyAuth = (req, res, next) => {
  // 🔹 Cek session dulu
  if (req.session.user) {
    req.user = req.session.user;
    return next();
  }

  // 🔹 Kalau nggak ada session, cek JWT
  const token = req.cookies.token || req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ msg: "Token tidak valid" });
  }
};
