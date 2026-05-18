const pdfParse = require("pdf-parse");

async function extractTextFromFile(file) {
    if (!file) {
        throw new Error("No file uploaded");
    }

    if (file.mimetype === "application/pdf") {
        const parsed = await pdfParse(file.buffer);
        return parsed.text;
    }

    return file.buffer.toString("utf-8");
}

module.exports = {
    extractTextFromFile
};