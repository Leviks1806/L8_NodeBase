// Конфигурация для загрузки правильного .env файла
const path = require('path');

function loadEnvFile() {
    const env = process.env.NODE_ENV || 'development';
    const envFile = `.env.${env}`;

    try {
        // Пробуем загрузить специфичный файл
        require('dotenv').config({ path: path.resolve(process.cwd(), envFile) });
        console.log(`✅ Загружен файл: ${envFile}`);
    } catch (error) {
        // Если не найден, загружаем основной .env
        console.log(`⚠️ Файл ${envFile} не найден, используется .env`);
        require('dotenv').config();
    }

    return process.env.MODE || 'development';
}

module.exports = { loadEnvFile };