
function wrapResponse(nativeRes) {
    nativeRes.status = function (code) {
        this.statusCode = code;
        return this;
    };

    nativeRes.json = function (data) {
        if (!this.headersSent) {
            this.setHeader('Content-Type', 'application/json; charset=utf-8');
        }
        this.end(JSON.stringify(data, null, 2));
        return this;
    };

    nativeRes.send = function (data) {
        if (typeof data === 'object' && data !== null) return this.json(data);
        if (!this.headersSent) {
            this.setHeader('Content-Type', 'text/plain; charset=utf-8');
        }
        this.end(String(data));
        return this;
    };

    return nativeRes;
}

module.exports = { wrapResponse };