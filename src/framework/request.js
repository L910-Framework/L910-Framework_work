
function parseBody(req) {
    return new Promise((resolve, reject) => {
        const method = req.method.toUpperCase();
        if (method === 'GET' || method === 'HEAD') return resolve({});

        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', () => {
            if (!body) return resolve({});
            try {
                resolve(JSON.parse(body));
            } catch (e) {
                const err = new Error('Invalid JSON in request body');
                err.statusCode = 400;
                reject(err);
            }
        });
        req.on('error', reject);
    });
}

async function parseRequest(nativeReq) {
    const parsedUrl = new URL(
        nativeReq.url,
        `http://${nativeReq.headers.host || 'localhost'}`
    );
    const body = await parseBody(nativeReq);

    return {
        method: nativeReq.method.toUpperCase(),
        url: parsedUrl.pathname,
        query: Object.fromEntries(parsedUrl.searchParams.entries()),
        params: {},
        body,
        headers: nativeReq.headers,
        raw: nativeReq
    };
}

module.exports = { parseRequest };