const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { sequelize } = require("./config/db");
const session = require("express-session");
const cookieParser = require("cookie-parser");

dotenv.config();
const app = express();

app.use(cors({
  origin: true,   // ✅ biar semua origin bisa
  credentials: true,
}));


app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secretkey",
    resave: false,
    saveUninitialized: false,
    cookie: { 
      secure: false,
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60
    },
  })
);

// Import Routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const kosRoutes = require("./routes/kosRoutes");
app.use("/api/kos", kosRoutes);



// DB Sync
sequelize.sync({ alter: true }).then(() => console.log("✅ DB Connected"));


app.listen(process.env.PORT || 5050, () =>
  console.log(`🚀 Server running on port ${process.env.PORT || 5050}`)
);
