const { readData, writeData } = require('../services/fileService');
const FILE = 'drivers.json';
exports.getAll = async (req, res) => res.json(await readData(FILE));
exports.getById = async (req, res) => {
    const d = (await readData(FILE)).find(x => x.id === Number(req.params.id));
    if (!d) return res.status(404).json({ error: 'Driver not found' });
    res.json(d);
};
exports.create = async (req, res) => {
    const drivers = await readData(FILE);
    const b = req.body || {};
    const newDriver = {
        id: Date.now(),
        fullName: b.fullName || `Driver_${Math.floor(Math.random() * 1000)}`,
        team: b.team || 'Unknown',
        championships: typeof b.championships === 'number' ? b.championships : 0,
        isActive: typeof b.isActive === 'boolean' ? b.isActive : true,
        dateOfBirth: b.dateOfBirth || '2000-01-01',
        raceWins: Array.isArray(b.raceWins) ? b.raceWins : [],
        modificationHistory: []
    };
    drivers.push(newDriver);
    await writeData(FILE, drivers);
    res.status(201).json(newDriver);
};
exports.updateFull = async (req, res) => {
    const drivers = await readData(FILE);
    const idx = drivers.findIndex(d => d.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: 'Driver not found' });
    const { id, ...rest } = req.body;
    drivers[idx] = {
        ...drivers[idx],
        ...rest,
        id: drivers[idx].id,
        modificationHistory: [...drivers[idx].modificationHistory, { action: 'PUT', at: new Date().toISOString() }]
    };
    await writeData(FILE, drivers);
    res.json(drivers[idx]);
};
exports.updatePartial = async (req, res) => {
    const drivers = await readData(FILE);
    const idx = drivers.findIndex(d => d.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: 'Driver not found' });
    const d = drivers[idx];
    const b = req.body || {};
    if (typeof b.championshipsDelta === 'number') d.championships += b.championshipsDelta;
    if (Array.isArray(b.addRaceWins)) d.raceWins.push(...b.addRaceWins);
    if (typeof b.isActive === 'boolean') d.isActive = b.isActive;
    d.modificationHistory.push({
        action: 'PATCH',
        at: new Date().toISOString(),
        changes: b
    });
    await writeData(FILE, drivers);
    res.json(d);
};
exports.remove = async (req, res) => {
    const drivers = await readData(FILE);
    const idx = drivers.findIndex(d => d.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: 'Driver not found' });
    const [removed] = drivers.splice(idx, 1);
    await writeData(FILE, drivers);
    res.json({ deleted: removed });
};
