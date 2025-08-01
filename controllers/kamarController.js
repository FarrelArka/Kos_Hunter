const { Kamar, KamarPhoto } = require("../models");

exports.createKamar = async (req, res) => {
  try {
    const { kos_id, nomor_kamar, harga, status } = req.body;

    const thumbnail = req.files?.thumbnail?.[0]?.filename || null;

    const kamar = await Kamar.create({
      kos_id, nomor_kamar, harga, status, thumbnail
    });

    if (req.files?.photos) {
      const photos = req.files.photos.map((file) => ({
        kamar_id: kamar.id,
        foto: file.filename, // 🔹 pakai foto
      }));
      await KamarPhoto.bulkCreate(photos);
    }

    res.json({ msg: "Kamar berhasil dibuat", kamar });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllKamar = async (req, res) => {
  const kamarList = await Kamar.findAll({ include: [KamarPhoto] });
  res.json(kamarList);
};
