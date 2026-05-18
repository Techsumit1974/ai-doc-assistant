const express = require("express");

const { getChunks } = require("../utils/memoryStore");
const { askAI } = require("../services/aiService");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({
                error: "Question required"
            });
        }

        const chunks = getChunks();

        if (!chunks.length) {
            return res.status(400).json({
                error: "Upload document first"
            });
        }

        const answer = await askAI(question, chunks);

        res.json({
            answer
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

module.exports = router;