const http = require('http');

async function fetchUrl(url) {
    return new Promise((resolve, reject) => {
        http.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(data));
                } catch (e) {
                    reject(new Error(`Failed to parse response from ${url}: ${e.message}`));
                }
            });
        }).on('error', (err) => reject(err));
    });
}

async function diagnose() {
    const endpoints = [
        'http://localhost:3000/products',
        'http://localhost:3000/suppliers',
        'http://localhost:3000/orders'
    ];

    for (let i = 1; i <= 5; i++) {
        console.log(`\n--- Set ${i} ---`);
        for (const url of endpoints) {
            try {
                const result = await fetchUrl(url);
                console.log(`${url}: Found ${result.length} items`);
            } catch (err) {
                console.error(`${url}: ERROR - ${err.message}`);
            }
        }
        await new Promise(r => setTimeout(r, 1000));
    }
}

diagnose();
