const fs = require('fs');
const path = require('path');

function writeToFile(filePath, content) {
    try {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Файл успешно записан: ${filePath}`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка при записи в файл ${filePath}:`, error.message);
        return false;
    }
}

function readFromFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️ Файл не найден: ${filePath}`);
            return null;
        }

        const content = fs.readFileSync(filePath, 'utf8');
        console.log(`✅ Файл успешно прочитан: ${filePath}`);
        return content;
    } catch (error) {
        console.error(`❌ Ошибка при чтении файла ${filePath}:`, error.message);
        return null;
    }
}

function updateFile(filePath, newContent) {
    try {
        // Проверяем существование файла
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️ Файл не найден: ${filePath}`);
            return false;
        }

        // Полностью перезаписываем файл
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`✅ Файл успешно обновлен: ${filePath}`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка при обновлении файла ${filePath}:`, error.message);
        return false;
    }
}

function clearFile(filePath) {
    try {
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️ Файл не найден: ${filePath}`);
            return false;
        }

        // Записываем пустую строку
        fs.writeFileSync(filePath, '', 'utf8');
        console.log(`✅ Файл успешно очищен: ${filePath}`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка при очистке файла ${filePath}:`, error.message);
        return false;
    }
}

function cleanFileNoise(filePath) {
    try {
        // Читаем файл
        const content = readFromFile(filePath);
        if (content === null) return false;

        // Удаляем все цифры
        let cleanedContent = content.replace(/\d/g, '');

        // Переводим все большие буквы в маленькие
        cleanedContent = cleanedContent.toLowerCase();

        // Удаляем лишние пробелы (опционально)
        cleanedContent = cleanedContent.replace(/\s+/g, ' ').trim();

        // Записываем обратно
        writeToFile(filePath, cleanedContent);
        console.log(`✅ Шум удален из файла: ${filePath}`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка при очистке шума в файле ${filePath}:`, error.message);
        return false;
    }
}

function copyFile(sourcePath, targetPath) {
    try {
        if (!fs.existsSync(sourcePath)) {
            console.log(`⚠️ Исходный файл не найден: ${sourcePath}`);
            return false;
        }

        // Читаем содержимое исходного файла
        const content = fs.readFileSync(sourcePath, 'utf8');

        // Создаем директорию для целевого файла, если её нет
        const targetDir = path.dirname(targetPath);
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        // Записываем в целевой файл
        fs.writeFileSync(targetPath, content, 'utf8');
        console.log(`✅ Файл скопирован: ${sourcePath} → ${targetPath}`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка при копировании файла:`, error.message);
        return false;
    }
}

function createDirectory(dirPath) {
    try {
        if (fs.existsSync(dirPath)) {
            console.log(`⚠️ Папка уже существует: ${dirPath}`);
            return false;
        }

        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`✅ Папка создана: ${dirPath}`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка при создании папки ${dirPath}:`, error.message);
        return false;
    }
}

function deleteDirectory(dirPath) {
    try {
        if (!fs.existsSync(dirPath)) {
            console.log(`⚠️ Папка не найдена: ${dirPath}`);
            return false;
        }

        // Проверяем, что это действительно папка
        const stats = fs.statSync(dirPath);
        if (!stats.isDirectory()) {
            console.log(`⚠️ Указанный путь не является папкой: ${dirPath}`);
            return false;
        }

        // Удаляем папку рекурсивно
        fs.rmSync(dirPath, { recursive: true, force: true });
        console.log(`✅ Папка удалена: ${dirPath}`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка при удалении папки ${dirPath}:`, error.message);
        return false;
    }
}

function getAllFiles(excludePatterns = []) {
    try {
        const projectRoot = process.cwd(); // Текущая директория проекта
        const defaultExclude = [
            'node_modules',
            '.git',
            '.env',
            'package-lock.json',
            '.gitignore',
            '.vscode'
        ];

        const allExclude = [...defaultExclude, ...excludePatterns];
        const allFiles = [];

        function scanDirectory(dir) {
            const items = fs.readdirSync(dir);

            for (const item of items) {
                const fullPath = path.join(dir, item);
                const relativePath = path.relative(projectRoot, fullPath);

                // Пропускаем исключенные папки/файлы
                if (allExclude.some(pattern => relativePath.includes(pattern))) {
                    continue;
                }

                const stats = fs.statSync(fullPath);

                if (stats.isDirectory()) {
                    scanDirectory(fullPath);
                } else {
                    // Проверяем расширение файла
                    const ext = path.extname(item).toLowerCase();
                    if (['.txt', '.json', '.rtf'].includes(ext)) {
                        allFiles.push(fullPath);
                    }
                }
            }
        }

        scanDirectory(projectRoot);

        console.log(`✅ Найдено файлов: ${allFiles.length}`);
        return allFiles;
    } catch (error) {
        console.error(`❌ Ошибка при поиске файлов:`, error.message);
        return [];
    }
}

function cleanProject() {
    try {
        console.log('🧹 Начинаю очистку проекта...');

        const projectRoot = process.cwd();
        const protectedItems = [
            'node_modules',
            '.git',
            '.env',
            'package.json',
            'package-lock.json',
            '.gitignore',
            'index.js',
            'os/index.js',
            'fs-module/index.js'
        ];

        function cleanDirectory(dir) {
            const items = fs.readdirSync(dir);

            for (const item of items) {
                const fullPath = path.join(dir, item);
                const relativePath = path.relative(projectRoot, fullPath);

                // Пропускаем защищенные элементы
                if (protectedItems.some(pattern => relativePath.includes(pattern))) {
                    console.log(`🔒 Пропускаем защищенный элемент: ${relativePath}`);
                    continue;
                }

                const stats = fs.statSync(fullPath);

                if (stats.isDirectory()) {
                    // Удаляем всю папку
                    fs.rmSync(fullPath, { recursive: true, force: true });
                    console.log(`🗑️ Удалена папка: ${relativePath}`);
                } else {
                    // Удаляем файл
                    fs.unlinkSync(fullPath);
                    console.log(`🗑️ Удален файл: ${relativePath}`);
                }
            }
        }

        cleanDirectory(projectRoot);
        console.log('✅ Очистка проекта завершена!');
        return true;
    } catch (error) {
        console.error(`❌ Ошибка при очистке проекта:`, error.message);
        return false;
    }
}

function testAllFunctions() {
    console.log('🧪 ТЕСТИРОВАНИЕ ФУНКЦИЙ ФАЙЛОВОЙ СИСТЕМЫ\n');

    const testDir = './test-files';
    createDirectory(testDir);

    console.log('\n1. Тест записи в файл:');
    const testFile = path.join(testDir, 'test.txt');
    writeToFile(testFile, 'Hello World 123! ABC DEF');

    console.log('\n2. Тест чтения из файла:');
    const content = readFromFile(testFile);
    console.log('Содержимое:', content);

    console.log('\n3. Тест обновления файла:');
    updateFile(testFile, 'Новое содержимое без цифр!');
    console.log('Обновленное содержимое:', readFromFile(testFile));

    console.log('\n4. Тест очистки шума:');
    writeToFile(testFile, 'Hello 123 WORLD 456! TEST 789');
    console.log('До очистки:', readFromFile(testFile));
    cleanFileNoise(testFile);
    console.log('После очистки:', readFromFile(testFile));

    console.log('\n5. Тест копирования файла:');
    const copiedFile = path.join(testDir, 'copied.txt');
    copyFile(testFile, copiedFile);
    console.log('Содержимое копии:', readFromFile(copiedFile));

    console.log('\n6. Тест работы с JSON:');
    const jsonFile = path.join(testDir, 'data.json');
    const jsonData = {
        name: "Student",
        group: "PI-123",
        subjects: ["Math", "Programming", "Physics"]
    };
    writeToFile(jsonFile, JSON.stringify(jsonData, null, 2));
    console.log('JSON файл создан');

    console.log('\n7. Поиск всех файлов проекта:');
    const allFiles = getAllFiles();
    console.log('Найдены файлы:');
    allFiles.forEach(file => console.log('  -', file));

    console.log('\n8. Тест очистки файла:');
    clearFile(testFile);
    console.log('Файл после очистки:', readFromFile(testFile) || '(пусто)');

    console.log('\n✅ Все тесты завершены!');
}

module.exports = {
    writeToFile,
    readFromFile,
    updateFile,
    clearFile,
    cleanFileNoise,
    copyFile,
    createDirectory,
    deleteDirectory,
    getAllFiles,
    cleanProject,
    testAllFunctions
};

if (require.main === module) {
    const args = process.argv.slice(2);

    if (args[0] === 'clean') {
        console.log('⚠️ ВНИМАНИЕ: Эта операция удалит все файлы и папки кроме служебных!');
        console.log('Для подтверждения введите "YES":');

        cleanProject();
    } else if (args[0] === 'scan') {
        const files = getAllFiles();
        console.log('\n📁 Файлы проекта:');
        files.forEach(file => console.log('  ', file));
    } else {
        testAllFunctions();
    }
}