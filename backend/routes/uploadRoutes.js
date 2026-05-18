const express = require("express");
const multer = require("multer");

const { extractTextFromFile } = require("../services/pdfService");
const { splitTextIntoChunks } = require("../services/chunkService");
const { setChunks } = require("../utils/memoryStore");

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage()
});

router.post("/", upload.single("file"), async (req, res) => {
    try {
        const text = await extractTextFromFile(req.file);

        const chunks = splitTextIntoChunks(text);

        setChunks(chunks);

        res.json({
            message: "Document uploaded successfully",
            chunkCount: chunks.length,
            preview: text.substring(0, 500)
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

module.exports = router;