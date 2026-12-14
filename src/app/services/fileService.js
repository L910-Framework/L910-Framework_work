const fs = require('fs/promises');
const path = require('path');
const DATA_DIR = path.join(__dirname, '../../../data');
async function readData(fileName) {
    const filePath = path.join(DATA_DIR, fileName);
    try {
        return JSON.parse(await fs.readFile(filePath, 'utf-8'));
    } catch (err) {
        if (err.code === 'ENOENT') return [];
        throw err;
    }
}
async function writeData(fileName, data) {
    const filePath = path.join(DATA_DIR, fileName);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
module.exports = { readData, writeData };
