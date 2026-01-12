const os = require('os');
require('dotenv').config();

function getOSInfo() {
    console.log('=== ОСНОВНАЯ ИНФОРМАЦИЯ ОБ ОПЕРАЦИОННОЙ СИСТЕМЕ ===\n');

    console.log(`1. Платформа: ${os.platform()}`);

    console.log(`2. Архитектура: ${os.arch()}`);

    console.log(`3. Версия ОС: ${os.version()}`);

    console.log(`4. Имя компьютера: ${os.hostname()}`);

    console.log(`5. Домашняя директория: ${os.homedir()}`);

    const freeMemoryGB = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);
    console.log(`6. Свободная память: ${freeMemoryGB} GB`);

    const totalMemoryGB = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
    console.log(`7. Всего памяти: ${totalMemoryGB} GB`);

    const uptimeHours = (os.uptime() / 3600).toFixed(2);
    console.log(`8. Время работы системы: ${uptimeHours} часов`);

    console.log('\n9. Сетевые интерфейсы:');
    const networkInterfaces = os.networkInterfaces();

    for (const interfaceName in networkInterfaces) {
        console.log(`   ${interfaceName}:`);
        networkInterfaces[interfaceName].forEach(interfaceInfo => {
            if (interfaceInfo.family === 'IPv4' && !interfaceInfo.internal) {
                console.log(`     IP-адрес: ${interfaceInfo.address}`);
            }
        });
    }

    console.log('\n' + '='.repeat(50));
}

function checkFreeMemory() {
    const freeMemoryBytes = os.freemem();
    const freeMemoryGB = freeMemoryBytes / (1024 * 1024 * 1024);
    const requiredMemoryGB = 4;

    console.log('\n=== ПРОВЕРКА СВОБОДНОЙ ПАМЯТИ ===');
    console.log(`Свободно памяти: ${freeMemoryGB.toFixed(2)} GB`);
    console.log(`Требуется: ${requiredMemoryGB} GB`);

    if (freeMemoryGB > requiredMemoryGB) {
        console.log('✅ Свободной памяти БОЛЬШЕ 4GB');
        return true;
    } else {
        console.log('❌ Свободной памяти МЕНЬШЕ 4GB');
        return false;
    }
}

function checkAccessMode() {
    const mode = process.env.ACCESS_MODE;

    console.log('\n=== ПРОВЕРКА РЕЖИМА ДОСТУПА ===');
    console.log(`Текущий режим: ${mode}`);

    if (!mode) {
        console.log('❌ Переменная ACCESS_MODE не найдена в .env файле');
        return false;
    }

    if (mode.toLowerCase() === 'admin') {
        console.log('✅ Доступ разрешен (режим: admin)');
        return true;
    } else if (mode.toLowerCase() === 'user') {
        console.log('⚠️ Ограниченный доступ (режим: user)');
        return false;
    } else {
        console.log(`❌ Неизвестный режим доступа: ${mode}`);
        return false;
    }
}

function getOSInfoWithAccessCheck() {
    console.log('🚀 ЗАПУСК ПРОГРАММЫ ДЛЯ РАБОТЫ С ОС\n');

    const hasAccess = checkAccessMode();

    if (hasAccess) {

        getOSInfo();
        checkFreeMemory();

        console.log('\n=== ДОПОЛНИТЕЛЬНАЯ ИНФОРМАЦИЯ (только для admin) ===');
        console.log(`Тип ОС: ${os.type()}`);
        console.log(`Время запуска системы: ${new Date(Date.now() - os.uptime() * 1000)}`);
        console.log(`Загрузка системы: ${os.loadavg().map(v => v.toFixed(2)).join(', ')}`);
    } else {

        console.log('\n Вам доступна только ограниченная информация:');
        console.log(`Платформа: ${os.platform()}`);
        console.log(`Имя компьютера: ${os.hostname()}`);

        checkFreeMemory();
    }
}

getOSInfoWithAccessCheck();

module.exports = {
    getOSInfo,
    checkFreeMemory,
    checkAccessMode,
    getOSInfoWithAccessCheck
};