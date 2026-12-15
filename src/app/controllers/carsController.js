const { readData, writeData } = require('../services/fileService');
const FILE = 'cars.json';
exports.getAll = async (req, res) => res.json(await readData(FILE));
exports.getById = async (req, res) => {
    const car = (await readData(FILE)).find(c => c.id === Number(req.params.id));
    if (!car) return res.status(404).json({ error: 'Car not found' });
    res.json(car);
};
exports.create = async (req, res) => {
    const cars = await readData(FILE);
    const b = req.body || {};
    const newCar = {
        id: Date.now(),
        chassisName: b.chassisName || `CHASSIS-${Math.floor(Math.random() * 1000)}`,
        team: b.team || 'Unknown Team',
        enginePower: typeof b.enginePower === 'number' ? b.enginePower : 950 + Math.floor(Math.random() * 100),
        isChampionshipWinner: Boolean(b.isChampionshipWinner),
        presentationDate: b.presentationDate || new Date().toISOString().split('T')[0],
        sponsors: Array.isArray(b.sponsors) ? b.sponsors : [],
        modificationHistory: []
    };
    cars.push(newCar);
    await writeData(FILE, cars);
    res.status(201).json(newCar);
};
exports.updateFull = async (req, res) => {
    const cars = await readData(FILE);
    const idx = cars.findIndex(c => c.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: 'Car not found' });
    const { id, ...rest } = req.body;
    cars[idx] = {
        ...cars[idx],
        ...rest,
        id: cars[idx].id,
        modificationHistory: [...cars[idx].modificationHistory, { action: 'PUT', at: new Date().toISOString() }]
    };
    await writeData(FILE, cars);
    res.json(cars[idx]);
};
exports.updatePartial = async (req, res) => {
    const cars = await readData(FILE);
    const idx = cars.findIndex(c => c.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: 'Car not found' });
    const car = cars[idx];
    const b = req.body || {};
    if (Array.isArray(b.addSponsors)) car.sponsors.push(...b.addSponsors);
    if (typeof b.enginePowerDelta === 'number') car.enginePower += b.enginePowerDelta;
    car.modificationHistory.push({
        action: 'PATCH',
        at: new Date().toISOString(),
        changes: b
    });
    await writeData(FILE, cars);
    res.json(car);
};
exports.remove = async (req, res) => {
    const cars = await readData(FILE);
    const idx = cars.findIndex(c => c.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: 'Car not found' });
    const [removed] = cars.splice(idx, 1);
    await writeData(FILE, cars);
    res.json({ deleted: removed });
};
