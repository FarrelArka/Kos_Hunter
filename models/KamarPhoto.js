const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const KamarPhoto = sequelize.define("KamarPhoto", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  kamar_id: { type: DataTypes.INTEGER, allowNull: false },
  foto: { type: DataTypes.STRING, allowNull: false }
});

module.exports = KamarPhoto;
