const Kos = require("./Kos");
const Kamar = require("./Kamar");
const KosPhoto = require("./KosPhoto");

// Relasi
Kos.hasMany(Kamar, { foreignKey: "kos_id" });
Kamar.belongsTo(Kos, { foreignKey: "kos_id" });

Kos.hasMany(KosPhoto, { foreignKey: "kos_id" });
KosPhoto.belongsTo(Kos, { foreignKey: "kos_id" });

module.exports = { Kos, Kamar, KosPhoto };
