const app = require('./framework/app');
const routes = require('./app/routes');

// Подключаем маршруты приложения к фреймворку
routes(app);

// Обработчик глобальных ошибок, чтобы сервер не падал (Требование ТЗ п.5)
app.use((err, req, res) => {
    console.error('Global Error:', err.message);
    res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});