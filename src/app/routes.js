const cars = require('./controllers/carsController');
const drivers = require('./controllers/driversController');
module.exports = (app) => {
    app.get('/cars', cars.getAll);
    app.get('/cars/:id', cars.getById);
    app.post('/cars', cars.create);
    app.put('/cars/:id', cars.updateFull);
    app.patch('/cars/:id', cars.updatePartial);
    app.delete('/cars/:id', cars.remove);

    app.get('/drivers', drivers.getAll);
    app.get('/drivers/:id', drivers.getById);
    app.post('/drivers', drivers.create);
    app.put('/drivers/:id', drivers.updateFull);
    app.patch('/drivers/:id', drivers.updatePartial);
    app.delete('/drivers/:id', drivers.remove);
};
