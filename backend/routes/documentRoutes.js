
const express = require("express");
const multer = require("multer");
const path = require("path");
const Document = require("../models/Document");

const router = express.Router();

// Store uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Upload document
router.post("/upload", upload.single("document"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please select a document"
      });
    }

    const document = new Document({
      fileName: req.file.originalname
    });

    await document.save();

    res.status(201).json({
      message: "Document uploaded successfully",
      document
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all documents
console.log("DOCUMENT ROUTES LOADED");
router.get("/", async (req, res) => {
  console.log("GET DOCUMENTS ROUTE CALLED");
  try {
    const documents = await Document.find().sort({ uploadedAt: -1 });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update document status
router.put("/:id", async (req, res) => {
  try {
    const document = await Document.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    res.json(document);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
