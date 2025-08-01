const express = require("express");
const { createKamar, getAllKamar } = require("../controllers/kamarController");
const upload = require("../middlewares/upload");

const router = express.Router();

router.post(
  "/",
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "photos", maxCount: 10 },
  ]),
  createKamar
);

router.get("/", getAllKamar);

module.exports = router;
