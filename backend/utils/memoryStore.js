let chunks = [];

function setChunks(newChunks) {
    chunks = newChunks;
}

function getChunks() {
    return chunks;
}

module.exports = {
    setChunks,
    getChunks
};