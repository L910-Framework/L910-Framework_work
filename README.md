# L910-Framework
**Вариант:** (Автомобили)
**Команда:** Стогова Е., Силов Р., Андриевская А.
**Лид:** <span style="color:red">Машлякевич М.</span>

1. **Car (Автомобиль)** - объект, представляющий автомобиль в системе. Содержит поля: `id` (number), `brand` (string), `model` (string), `year` (number), `isElectric` (boolean), `releaseDate` (Date string), `features` (Array).
2. **Driver (Водитель)** - объект, представляющий водителя. Содержит поля: `id` (number), `name` (string), `experienceYears` (number), `hasLicense` (boolean), `licenseDate` (Date string), `cars` (Array).

| Метод | Путь | Описание | Тело запроса (Body) |
|---|---|---|---|
| GET | `/cars` | Получить список всех автомобилей | - |
| GET | `/cars/:id` | Получить автомобиль по ID | - |
| POST | `/cars` | Создать новый автомобиль (рандомайзер) | - |
| PUT | `/cars/:id` | Полностью обновить автомобиль | `{ "brand": "Toyota", "year": 2022, ... }` |
| PATCH | `/cars/:id` | Частично обновить (неидемпотентно: увеличивает пробег) | `{ "addMileage": 100 }` |
| DELETE | `/cars/:id` | Удалить автомобиль | - |

| Метод | Путь | Описание | Тело запроса (Body) |
|---|---|---|---|
| GET | `/drivers` | Получить список всех водителей | - |
| GET | `/drivers/:id` | Получить водителя по ID | - |
| POST | `/drivers` | Создать нового водителя (рандомайзер) | - |
| PUT | `/drivers/:id` | Полностью обновить водителя | `{ "name": "Иван", "experienceYears": 5, ... }` |
| PATCH | `/drivers/:id` | Частично обновить (неидемпотентно: добавляет авто в массив) | `{ "addCarId": 7 }` |
| DELETE | `/drivers/:id` | Удалить водителя | - |