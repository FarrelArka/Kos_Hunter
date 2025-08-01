const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Kos = sequelize.define("Kos", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  owner_id: { type: DataTypes.INTEGER, allowNull: false },
  nama_kos: { type: DataTypes.STRING, allowNull: false },
  alamat: { type: DataTypes.TEXT, allowNull: false },
  gender_kamar: { type: DataTypes.ENUM("pria", "wanita", "campur"), allowNull: false },
  harga: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  deskripsi: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM("tersedia", "penuh"), defaultValue: "tersedia" },
  thumbnail: { type: DataTypes.STRING, allowNull: true }
});

module.exports = Kos;
