// Загружаем правильный .env файл в зависимости от NODE_ENV
const { loadEnvFile } = require('./dotenv-config.js');
const currentMode = loadEnvFile();

console.log('🎓 СТУДЕНЧЕСКИЙ ПРОЕКТ - МНОГОРЕЖИМНАЯ КОНФИГУРАЦИЯ');
console.log('='.repeat(60));
console.log(`Текущий режим: ${currentMode.toUpperCase()}`);
console.log(`Студент: ${process.env.STUDENT_FIRST_NAME} ${process.env.STUDENT_LAST_NAME}`);
console.log(`Группа: ${process.env.STUDENT_GROUP}`);
console.log(`Номер: ${process.env.STUDENT_LIST_NUMBER}`);
console.log('='.repeat(60));

// Меню выбора модуля
const args = process.argv.slice(2);
const moduleChoice = args[0] || 'main';

switch (moduleChoice) {
    case 'os':
        console.log('\n📊 Запускаем модуль ОС...\n');
        require('./os/index.js');
        break;

    case 'fs':
        console.log('\n📁 Запускаем модуль файловой системы...\n');
        const fsModule = require('./fs-module/index.js');

        if (args[1] === 'test') {
            fsModule.testAllFunctions();
        } else if (args[1] === 'clean') {
            console.log('⚠️ Запуск очистки проекта...');
            fsModule.cleanProject();
        } else {
            console.log('Доступные команды:');
            console.log('  npm run fs test    - тестирование функций');
            console.log('  npm run fs clean   - очистка проекта');
            console.log('  npm run fs scan    - поиск всех файлов');
        }
        break;

    case 'modules':
    case 'bcrypt':
        console.log('\n🔐 Запускаем модуль bcrypt и режимов...\n');
        require('./modules/index.js');
        break;

    default:
        console.log('\n📋 ДОСТУПНЫЕ КОМАНДЫ:');
        console.log('='.repeat(40));
        console.log('🎯 Основные команды:');
        console.log('  npm start         - запуск в режиме разработки');
        console.log('  npm run build     - запуск в продакшен режиме');
        console.log('  npm run deploy    - запуск в режиме домена');
        console.log('  npm run dev       - запуск с nodemon');
        console.log('');
        console.log('📦 Модули:');
        console.log('  npm run os        - модуль операционной системы');
        console.log('  npm run fs        - модуль файловой системы');
        console.log('  npm run modules   - модуль bcrypt и режимов');
        console.log('');
        console.log('⚙️ Текущая конфигурация:');
        console.log(`  Режим: ${currentMode}`);
        console.log(`  NODE_ENV: ${process.env.NODE_ENV || 'development'}`);
        console.log(`  Отладка: ${process.env.DEBUG === 'true' ? 'Включена' : 'Выключена'}`);

        // Создаем демо-файл для nodemon
        if (process.env.NODE_ENV === 'development') {
            const fs = require('fs');
            const demoFile = 'nodemon-demo.txt';
            fs.writeFileSync(demoFile, `Файл создан: ${new Date()}\nРежим: ${currentMode}`);
            console.log(`\n📝 Создан демо-файл для nodemon: ${demoFile}`);
            console.log('✏️ Попробуйте изменить любой .js файл и увидите перезагрузку!');
        }
}
