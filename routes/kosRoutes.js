const express = require("express");
const router = express.Router();
const kosController = require("../controllers/kosController");
const upload = require("../middlewares/upload");

// ✅ CREATE Kos (thumbnail + multiple photos)
router.post(
  "/",
  upload.fields([{ name: "thumbnail", maxCount: 1 }, { name: "photos", maxCount: 10 }]),
  kosController.createKos
);

// ✅ READ
router.get("/", kosController.getAllKos);
router.get("/:id", kosController.getKosById);

// ✅ UPDATE (bisa update foto juga)
router.put(
  "/:id",
  upload.fields([{ name: "thumbnail", maxCount: 1 }, { name: "photos", maxCount: 10 }]),
  kosController.updateKos
);

// ✅ DELETE
router.delete("/:id", kosController.deleteKos);

module.exports = router;
