const bcrypt = require('bcrypt');
require('dotenv').config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

function showCurrentMode() {
    console.log('='.repeat(50));
    console.log('🚀 ИНФОРМАЦИЯ О РЕЖИМЕ РАБОТЫ');
    console.log('='.repeat(50));

    const currentMode = process.env.MODE || 'не указан';
    const nodeEnv = process.env.NODE_ENV || 'не указан';

    console.log(`📁 Загружен файл: .env.${nodeEnv}`);
    console.log(`🔧 Текущий режим: ${currentMode}`);
    console.log(`🌐 NODE_ENV: ${nodeEnv}`);

    switch (currentMode) {
        case 'development':
            console.log('💻 Режим: Разработка');
            console.log('📊 Отладка: ' + (process.env.DEBUG === 'true' ? 'Включена ✅' : 'Выключена'));
            console.log('📝 Уровень логов: ' + (process.env.LOG_LEVEL || 'не указан'));
            break;

        case 'production':
            console.log('🏭 Режим: Продакшен');
            console.log('🔒 Доступ: ' + (process.env.ACCESS_MODE || 'не указан'));
            console.log('🌐 API: ' + (process.env.API_URL || 'не указан'));
            break;

        case 'domain':
            console.log('🌍 Режим: Настройка домена');
            console.log('🔗 Домен: ' + (process.env.DOMAIN || 'не указан'));
            console.log('🔐 SSL: ' + (process.env.SSL === 'true' ? 'Включен ✅' : 'Выключен'));
            break;

        default:
            console.log('❓ Неизвестный режим работы');
    }

    console.log('='.repeat(50));
    return currentMode;
}

async function encryptPasswords() {
    console.log('\n🔐 ШИФРОВАНИЕ ПАРОЛЕЙ С ПОМОЩЬЮ BCRYPT');
    console.log('='.repeat(50));

    const passwords = [
        'password123',
        'qwerty12345',
        'admin123456',
        'letmein2024',
        'welcome123',
        '1234567890',
        'ilovecoding',
        'nodejs_rocks',
        'javascript2024',
        'secure_pass',
        'my_secret_pwd',
        'student_project',
        'final_password'
    ];

    const saltRounds = 10;
    const results = [];

    console.log(`Количество паролей: ${passwords.length}`);
    console.log(`Сложность (saltRounds): ${saltRounds}`);
    console.log('-'.repeat(50));

    for (let i = 0; i < passwords.length; i++) {
        const password = passwords[i];
        const startTime = Date.now();

        try {
            const hash = await bcrypt.hash(password, saltRounds);
            const endTime = Date.now();
            const duration = endTime - startTime;

            results.push({
                password: password,
                hash: hash.substring(0, 30) + '...',
                duration: duration,
                index: i + 1
            });

            console.log(`Пароль ${i + 1}: "${password}"`);
            console.log(`  Время шифрования: ${duration}ms`);
            console.log(`  Хеш: ${hash.substring(0, 30)}...`);
            console.log('');

        } catch (error) {
            console.error(`❌ Ошибка при шифровании пароля ${i + 1}:`, error.message);
        }
    }

    console.log('='.repeat(50));
    console.log('📊 АНАЛИЗ РЕЗУЛЬТАТОВ ШИФРОВАНИЯ');
    console.log('='.repeat(50));

    const totalTime = results.reduce((sum, item) => sum + item.duration, 0);
    const avgTime = totalTime / results.length;
    const minTime = Math.min(...results.map(item => item.duration));
    const maxTime = Math.max(...results.map(item => item.duration));

    console.log(`Общее время шифрования: ${totalTime}ms`);
    console.log(`Среднее время на пароль: ${avgTime.toFixed(2)}ms`);
    console.log(`Минимальное время: ${minTime}ms`);
    console.log(`Максимальное время: ${maxTime}ms`);

    const sortedByTime = [...results].sort((a, b) => a.duration - b.duration);

    console.log('\n🏆 Самый быстрый пароль:');
    console.log(`  Пароль ${sortedByTime[0].index}: "${sortedByTime[0].password}"`);
    console.log(`  Время: ${sortedByTime[0].duration}ms`);

    console.log('\n🐌 Самый медленный пароль:');
    console.log(`  Пароль ${sortedByTime[sortedByTime.length - 1].index}: "${sortedByTime[sortedByTime.length - 1].password}"`);
    console.log(`  Время: ${sortedByTime[sortedByTime.length - 1].duration}ms`);

    console.log('\n💡 ВЫВОД О ВРЕМЕНИ ВЫПОЛНЕНИЯ:');
    console.log('='.repeat(50));
    console.log('1. Разное время шифрования объясняется тем, что bcrypt:');
    console.log('   - Использует разные соли для каждого хеша');
    console.log('   - Время зависит от сложности (saltRounds)');
    console.log('   - Может варьироваться из-за нагрузки на CPU');
    console.log('');
    console.log('2. Первые пароли обычно шифруются дольше из-за:');
    console.log('   - Прогрева модуля bcrypt');
    console.log('   - Инициализации внутренних структур данных');
    console.log('');
    console.log('3. Безопасность vs Производительность:');
    console.log('   - Чем больше saltRounds, тем медленнее, но безопаснее');
    console.log('   - Рекомендуемое значение: 10-12 раундов');
    console.log('');
    console.log('4. Консистентность времени:');
    console.log('   - Время должно быть примерно одинаковым');
    console.log('   - Большие отклонения могут указывать на проблемы');

    return results;
}

async function verifyPasswords() {
    console.log('\n🔍 ПРОВЕРКА ШИФРОВАНИЯ ПАРОЛЕЙ');
    console.log('='.repeat(50));

    const testPassword = 'test_password_123';
    const wrongPassword = 'wrong_password_456';

    try {
        const startTime = Date.now();
        const hash = await bcrypt.hash(testPassword, 10);
        const hashTime = Date.now() - startTime;

        console.log(`Пароль для проверки: "${testPassword}"`);
        console.log(`Время шифрования: ${hashTime}ms`);
        console.log(`Хеш: ${hash.substring(0, 30)}...`);

        const verifyStart = Date.now();
        const isMatch = await bcrypt.compare(testPassword, hash);
        const verifyTime = Date.now() - verifyStart;

        console.log(`\n✅ Проверка правильного пароля:`);
        console.log(`   Результат: ${isMatch ? 'СОВПАДАЕТ ✅' : 'НЕ СОВПАДАЕТ ❌'}`);
        console.log(`   Время проверки: ${verifyTime}ms`);

        const wrongStart = Date.now();
        const isWrongMatch = await bcrypt.compare(wrongPassword, hash);
        const wrongTime = Date.now() - wrongStart;

        console.log(`\n❌ Проверка неправильного пароля:`);
        console.log(`   Результат: ${isWrongMatch ? 'СОВПАДАЕТ ❌' : 'НЕ СОВПАДАЕТ ✅'}`);
        console.log(`   Время проверки: ${wrongTime}ms`);

        console.log('\n💡 Вывод: Проверка пароля занимает примерно столько же времени,');
        console.log('   что и шифрование, что защищает от timing-атак.');

    } catch (error) {
        console.error('❌ Ошибка при проверке паролей:', error.message);
    }
}

async function main() {
    console.log('🎯 МОДУЛЬ: NODEMON, BCRYPT И МНОГОРЕЖИМНАЯ КОНФИГУРАЦИЯ');
    console.log('='.repeat(60));

    showCurrentMode();

    await encryptPasswords();

    await verifyPasswords();

    console.log('\n🔄 ИНФОРМАЦИЯ О NODEMON');
    console.log('='.repeat(50));
    console.log('Nodemon автоматически перезапускает приложение при:');
    console.log('  - Изменении файлов с расширением .js');
    console.log('  - Изменении файлов .json и .env');
    console.log('  - Сохранении любых отслеживаемых файлов');
    console.log('');
    console.log('Для использования:');
    console.log('  npm run dev      - запуск с nodemon');
    console.log('  npm run modules  - запуск этого модуля с nodemon');
    console.log('');
    console.log('Nodemon отслеживает изменения в реальном времени!');
}

module.exports = {
    showCurrentMode,
    encryptPasswords,
    verifyPasswords,
    main
};

if (require.main === module) {
    main().catch(console.error);
}