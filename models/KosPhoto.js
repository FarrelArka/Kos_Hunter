const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const KosPhoto = sequelize.define("KosPhoto", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  kos_id: { type: DataTypes.INTEGER, allowNull: false },
  foto: { type: DataTypes.STRING, allowNull: false }
});

module.exports = KosPhoto;
