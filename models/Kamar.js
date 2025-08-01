const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Kamar = sequelize.define("Kamar", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  kos_id: { type: DataTypes.INTEGER, allowNull: false },
  nomor_kamar: { type: DataTypes.STRING, allowNull: false },
  harga: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  status: { type: DataTypes.ENUM("tersedia", "dipesan", "dihuni"), defaultValue: "tersedia" },
  thumbnail: { type: DataTypes.STRING, allowNull: true }
});

module.exports = Kamar;
