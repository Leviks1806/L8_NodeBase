const fs = require('fs');
const path = require('path');

const FileManager = {
    writeFile: function (filePath, content) {
        try {
            const dir = path.dirname(filePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            fs.writeFileSync(filePath, content, 'utf8');
            return { success: true, message: `Файл создан: ${filePath}` };
        } catch (error) {
            return { success: false, message: `Ошибка: ${error.message}` };
        }
    },

    readFile: function (filePath) {
        try {
            if (!fs.existsSync(filePath)) {
                return { success: false, message: 'Файл не найден', data: null };
            }

            const content = fs.readFileSync(filePath, 'utf8');
            return { success: true, message: 'Файл прочитан', data: content };
        } catch (error) {
            return { success: false, message: `Ошибка: ${error.message}`, data: null };
        }
    },

    createDirectory: function (dirPath) {
        try {
            if (fs.existsSync(dirPath)) {
                return { success: false, message: 'Директория уже существует' };
            }

            fs.mkdirSync(dirPath, { recursive: true });
            return { success: true, message: `Директория создана: ${dirPath}` };
        } catch (error) {
            return { success: false, message: `Ошибка: ${error.message}` };
        }
    },

    createStructure: function (structure, basePath = '.') {
        const results = [];

        for (const [item, content] of Object.entries(structure)) {
            const itemPath = path.join(basePath, item);

            if (typeof content === 'object' && content !== null) {
                const dirResult = this.createDirectory(itemPath);
                results.push(dirResult);

                if (dirResult.success) {
                    const subResults = this.createStructure(content, itemPath);
                    results.push(...subResults);
                }
            } else {
                const fileResult = this.writeFile(itemPath, String(content));
                results.push(fileResult);
            }
        }

        return results;
    },

    listFiles: function (dirPath = '.', extensions = ['.txt', '.json', '.js']) {
        try {
            if (!fs.existsSync(dirPath)) {
                return { success: false, message: 'Директория не найдена', files: [] };
            }

            const files = [];

            function scanDirectory(currentPath) {
                const items = fs.readdirSync(currentPath);

                for (const item of items) {
                    const fullPath = path.join(currentPath, item);
                    const stat = fs.statSync(fullPath);

                    if (stat.isDirectory()) {
                        if (!item.startsWith('.') && item !== 'node_modules') {
                            scanDirectory(fullPath);
                        }
                    } else {
                        const ext = path.extname(item).toLowerCase();
                        if (extensions.length === 0 || extensions.includes(ext)) {
                            files.push(fullPath);
                        }
                    }
                }
            }

            scanDirectory(dirPath);
            return {
                success: true,
                message: `Найдено ${files.length} файлов`,
                files: files
            };
        } catch (error) {
            return { success: false, message: `Ошибка: ${error.message}`, files: [] };
        }
    },

    cleanDirectory: function (dirPath, exclude = ['node_modules', '.git', '.env']) {
        try {
            if (!fs.existsSync(dirPath)) {
                return { success: false, message: 'Директория не найдена', deleted: 0 };
            }

            let deletedCount = 0;

            function clean(currentPath) {
                const items = fs.readdirSync(currentPath);

                for (const item of items) {
                    const fullPath = path.join(currentPath, item);
                    const relativePath = path.relative(dirPath, fullPath);

                    if (exclude.some(pattern => relativePath.includes(pattern))) {
                        continue;
                    }

                    const stat = fs.statSync(fullPath);

                    if (stat.isDirectory()) {
                        const subDeleted = clean(fullPath);
                        deletedCount += subDeleted;

                        if (fs.readdirSync(fullPath).length === 0) {
                            fs.rmdirSync(fullPath);
                            deletedCount++;
                        }
                    } else {
                        fs.unlinkSync(fullPath);
                        deletedCount++;
                    }
                }

                return deletedCount;
            }

            const totalDeleted = clean(dirPath);
            return {
                success: true,
                message: `Удалено ${totalDeleted} элементов`,
                deleted: totalDeleted
            };
        } catch (error) {
            return { success: false, message: `Ошибка: ${error.message}`, deleted: 0 };
        }
    }
};

module.exports = FileManager;