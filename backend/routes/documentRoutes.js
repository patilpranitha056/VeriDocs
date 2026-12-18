const express = require("express");
const Document = require("../models/Document");

const router = express.Router();

router.post("/upload", async (req, res) => {
  try {
    const { fileName } = req.body;

    if (!fileName) {
      return res.status(400).json({
        message: "File name is required"
      });
    }

    const document = new Document({ fileName });
    await document.save();

    res.status(201).json({
      message: "Document saved successfully",
      document
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;