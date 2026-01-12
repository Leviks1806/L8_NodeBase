const https = require('https');
const http = require('http');

async function fetchData(url, options = {}) {
    const startTime = Date.now();
    let isLoading = true;
    let error = null;
    let data = null;

    const defaultOptions = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'CustomDataLoader/1.0'
        },
        timeout: 10000
    };

    const finalOptions = { ...defaultOptions, ...options };

    return new Promise((resolve) => {
        const protocol = url.startsWith('https') ? https : http;

        const req = protocol.request(url, finalOptions, (res) => {
            let responseData = '';

            res.on('data', (chunk) => {
                responseData += chunk;
            });

            res.on('end', () => {
                isLoading = false;

                try {
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        const contentType = res.headers['content-type'] || '';

                        if (contentType.includes('application/json')) {
                            data = JSON.parse(responseData);
                        } else {
                            data = responseData;
                        }

                        resolve({
                            data,
                            isLoading: false,
                            error: null,
                            statusCode: res.statusCode,
                            duration: Date.now() - startTime
                        });
                    } else {
                        resolve({
                            data: null,
                            isLoading: false,
                            error: `HTTP Error ${res.statusCode}: ${res.statusMessage}`,
                            statusCode: res.statusCode,
                            duration: Date.now() - startTime
                        });
                    }
                } catch (parseError) {
                    resolve({
                        data: null,
                        isLoading: false,
                        error: `Parse Error: ${parseError.message}`,
                        statusCode: res.statusCode,
                        duration: Date.now() - startTime
                    });
                }
            });
        });

        req.on('error', (err) => {
            isLoading = false;
            resolve({
                data: null,
                isLoading: false,
                error: `Request Error: ${err.message}`,
                statusCode: null,
                duration: Date.now() - startTime
            });
        });

        req.on('timeout', () => {
            req.destroy();
            resolve({
                data: null,
                isLoading: false,
                error: 'Request timeout',
                statusCode: null,
                duration: Date.now() - startTime
            });
        });

        if (finalOptions.body) {
            req.write(JSON.stringify(finalOptions.body));
        }

        req.end();
    });
}

async function fetchJSONPlaceholder(resource) {
    const baseUrl = 'https://jsonplaceholder.typicode.com';
    const url = `${baseUrl}/${resource}`;

    console.log(`📡 Загружаем данные из: ${url}`);

    const result = await fetchData(url);

    if (result.error) {
        console.error(`❌ Ошибка загрузки: ${result.error}`);
    } else {
        console.log(`✅ Данные загружены успешно!`);
        console.log(`   Количество элементов: ${Array.isArray(result.data) ? result.data.length : 1}`);
        console.log(`   Время загрузки: ${result.duration}ms`);
        console.log(`   Статус код: ${result.statusCode}`);
    }

    return result;
}

async function fetchUsers() {
    return await fetchJSONPlaceholder('users');
}

async function fetchPosts() {
    return await fetchJSONPlaceholder('posts');
}

async function fetchTodos() {
    return await fetchJSONPlaceholder('todos');
}

async function fetchWithRetry(url, maxRetries = 3, delay = 1000) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        console.log(`Попытка ${attempt} из ${maxRetries}...`);

        const result = await fetchData(url);

        if (!result.error) {
            return result;
        }

        if (attempt < maxRetries) {
            console.log(`Повтор через ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }

    return {
        data: null,
        isLoading: false,
        error: `Failed after ${maxRetries} attempts`,
        statusCode: null,
        duration: 0
    };
}

module.exports = {
    fetchData,
    fetchJSONPlaceholder,
    fetchUsers,
    fetchPosts,
    fetchTodos,
    fetchWithRetry
};