require("dotenv").config();

const express = require("express");
const cors = require("cors");

const uploadRoutes = require("./routes/uploadRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();

app.use(cors());

app.use(express.json({
    limit: "10mb"
}));

app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        message: "Server running"
    });
});

app.use("/api/upload", uploadRoutes);
app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});