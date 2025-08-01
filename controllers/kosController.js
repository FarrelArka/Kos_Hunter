const { Kos, KosPhoto, Kamar } = require("../models");
const fs = require("fs");
const path = require("path");

exports.createKos = async (req, res) => {
  try {
    const { owner_id, nama_kos, alamat, gender_kamar, harga, deskripsi, status } = req.body;

    const thumbnail = req.files?.thumbnail?.[0]?.filename || null;

    const kos = await Kos.create({
      owner_id,
      nama_kos,
      alamat,
      gender_kamar,
      harga,
      deskripsi,
      status,
      thumbnail,
    });

    if (req.files?.photos) {
      const photos = req.files.photos.map((file) => ({
        kos_id: kos.id,
        foto: file.filename,
      }));
      await KosPhoto.bulkCreate(photos);
    }

    res.status(201).json({ msg: "Kos berhasil dibuat", kos });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllKos = async (req, res) => {
  try {
    const kosList = await Kos.findAll({ include: [KosPhoto, Kamar] });
    res.json(kosList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getKosById = async (req, res) => {
  try {
    const kos = await Kos.findByPk(req.params.id, { include: [KosPhoto, Kamar] });
    if (!kos) return res.status(404).json({ msg: "Kos tidak ditemukan" });
    res.json(kos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateKos = async (req, res) => {
  try {
    const kos = await Kos.findByPk(req.params.id);
    if (!kos) return res.status(404).json({ msg: "Kos tidak ditemukan" });

    const { nama_kos, alamat, gender_kamar, harga, deskripsi, status } = req.body;

    // ✅ Hapus thumbnail lama jika ada thumbnail baru
    if (req.files?.thumbnail) {
      if (kos.thumbnail) {
        const oldPath = path.join(__dirname, "../uploads", kos.thumbnail);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      kos.thumbnail = req.files.thumbnail[0].filename;
    }

    await kos.update({ nama_kos, alamat, gender_kamar, harga, deskripsi, status, thumbnail: kos.thumbnail });

    // ✅ Tambah foto baru kalau ada
    if (req.files?.photos) {
      const photos = req.files.photos.map((file) => ({
        kos_id: kos.id,
        foto: file.filename,
      }));
      await KosPhoto.bulkCreate(photos);
    }

    res.json({ msg: "Kos berhasil diupdate", kos });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteKos = async (req, res) => {
  try {
    const kos = await Kos.findByPk(req.params.id, { include: KosPhoto });
    if (!kos) return res.status(404).json({ msg: "Kos tidak ditemukan" });

    // Hapus thumbnail
    if (kos.thumbnail) {
      const thumbPath = path.join(__dirname, "../uploads", kos.thumbnail);
      if (fs.existsSync(thumbPath)) fs.unlinkSync(thumbPath);
    }

    // Hapus semua foto
    for (const photo of kos.KosPhotos) {
      const photoPath = path.join(__dirname, "../uploads", photo.foto);
      if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath);
    }

    await KosPhoto.destroy({ where: { kos_id: kos.id } });
    await kos.destroy();

    res.json({ msg: "Kos berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
