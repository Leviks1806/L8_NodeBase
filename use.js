const stringSorter = require('./custom-modules/string-sorter');
const dataLoader = require('./custom-modules/data-loader');
const fsManager = require('./custom-modules/fs-manager');

async function main() {
    console.log('🎯 ИСПОЛЬЗОВАНИЕ КАСТОМНЫХ МОДУЛЕЙ');
    console.log('='.repeat(60));

    console.log('\n📡 1. ЗАГРУЗКА ДАННЫХ С JSONPLACEHOLDER');
    console.log('-'.repeat(40));

    const usersResult = await dataLoader.fetchUsers();

    if (usersResult.error || !usersResult.data) {
        console.log('❌ Не удалось загрузить пользователей');
        return;
    }

    const users = usersResult.data;
    console.log(`✅ Загружено пользователей: ${users.length}`);

    console.log('\n🔤 2. СОРТИРОВКА ПОЛЬЗОВАТЕЛЕЙ ПО ИМЕНАМ');
    console.log('-'.repeat(40));

    const sortedUsers = stringSorter.sortByProperty(users, 'name');

    console.log('📋 Отсортированные пользователи:');
    sortedUsers.forEach((user, index) => {
        console.log(`  ${index + 1}. ${user.name} (${user.email})`);
    });

    console.log('\n📁 3. СОЗДАНИЕ СТРУКТУРЫ ПАПОК И ФАЙЛОВ');
    console.log('-'.repeat(40));

    const structure = {
        'users': {
            'names.txt': '',
            'emails.txt': ''
        }
    };

    const createResults = fsManager.createStructure(structure);
    createResults.forEach(result => {
        const status = result.success ? '✅' : '❌';
        console.log(`${status} ${result.message}`);
    });

    console.log('\n📝 4. ЗАПИСЬ ДАННЫХ В ФАЙЛЫ');
    console.log('-'.repeat(40));

    const namesContent = sortedUsers.map(user => user.name).join('\n');
    const emailsContent = sortedUsers.map(user => user.email).join('\n');

    const namesResult = fsManager.writeFile('./users/names.txt', namesContent);
    console.log(`${namesResult.success ? '✅' : '❌'} ${namesResult.message}`);

    const emailsResult = fsManager.writeFile('./users/emails.txt', emailsContent);
    console.log(`${emailsResult.success ? '✅' : '❌'} ${emailsResult.message}`);

    console.log('\n📊 5. ПРОВЕРКА СОЗДАННЫХ ФАЙЛОВ');
    console.log('-'.repeat(40));

    const namesCheck = fsManager.readFile('./users/names.txt');
    if (namesCheck.success) {
        const names = namesCheck.data.split('\n');
        console.log(`✅ Файл names.txt содержит ${names.length} имен`);
        console.log('   Первые 3 имени:');
        names.slice(0, 3).forEach(name => console.log(`   - ${name}`));
    }

    const emailsCheck = fsManager.readFile('./users/emails.txt');
    if (emailsCheck.success) {
        const emails = emailsCheck.data.split('\n');
        console.log(`\n✅ Файл emails.txt содержит ${emails.length} email-адресов`);
        console.log('   Первые 3 email:');
        emails.slice(0, 3).forEach(email => console.log(`   - ${email}`));
    }

    console.log('\n📦 6. ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИОНАЛЬНОСТИ');
    console.log('-'.repeat(40));

    console.log('🔤 Тест сортировки строк с пробелами:');
    const testStrings = [
        'John Doe',
        '  Alice Smith',
        'Bob   Johnson',
        '  Charlie Brown  '
    ];

    const sortedStrings = stringSorter.sortStringsIgnoreSpaces(testStrings);
    console.log('   До сортировки:', testStrings);
    console.log('   После сортировки:', sortedStrings);

    console.log('\n📡 Тест загрузки постов:');
    const postsResult = await dataLoader.fetchPosts();
    if (postsResult.success !== false) {
        console.log(`   Загружено постов: ${postsResult.data.length}`);
    }

    console.log('\n📂 Список файлов в проекте:');
    const filesResult = fsManager.listFiles('.', ['.js', '.txt', '.json']);
    if (filesResult.success) {
        console.log(`   Всего файлов: ${filesResult.files.length}`);
        console.log('   Первые 5 файлов:');
        filesResult.files.slice(0, 5).forEach(file => console.log(`   - ${file}`));
    }

    console.log('\n' + '='.repeat(60));
    console.log('✅ ВСЕ ОПЕРАЦИИ ЗАВЕРШЕНЫ УСПЕШНО!');
    console.log('='.repeat(60));

    console.log('\n📋 ИТОГОВАЯ ИНФОРМАЦИЯ:');
    console.log(`   • Загружено пользователей: ${users.length}`);
    console.log(`   • Создано файлов: 2 (names.txt, emails.txt)`);
    console.log(`   • Создано директорий: 1 (users/)`);
    console.log(`   • Отсортировано имен: ${sortedUsers.length}`);
}

main().catch(console.error);

module.exports = {
    stringSorter,
    dataLoader,
    fsManager,
    main
};