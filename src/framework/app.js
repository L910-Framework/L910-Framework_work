const http = require('http');
const { parseRequest } = require('./request');
const { wrapResponse } = require('./response');

class Application {
    constructor() {
        this.routes = { GET: [], POST: [], PUT: [], PATCH: [], DELETE: [] };
        this.middlewares = [];
    }

    use(fn) { this.middlewares.push(fn); return this; }
    get(path, ...h)    { this.routes.GET.push({ path, handlers: h });    return this; }
    post(path, ...h)   { this.routes.POST.push({ path, handlers: h });   return this; }
    put(path, ...h)    { this.routes.PUT.push({ path, handlers: h });    return this; }
    patch(path, ...h)  { this.routes.PATCH.push({ path, handlers: h });  return this; }
    delete(path, ...h) { this.routes.DELETE.push({ path, handlers: h }); return this; }

    matchRoute(routePath, requestPath) {
        const r = routePath.split('/').filter(Boolean);
        const p = requestPath.split('?')[0].split('/').filter(Boolean);
        if (r.length !== p.length) return null;
        const params = {};
        for (let i = 0; i < r.length; i++) {
            if (r[i].startsWith(':')) params[r[i].slice(1)] = decodeURIComponent(p[i]);
            else if (r[i] !== p[i]) return null;
        }
        return params;
    }

    findRoute(method, url) {
        for (const route of this.routes[method] || []) {
            const params = this.matchRoute(route.path, url);
            if (params !== null) return { ...route, params };
        }
        return null;
    }

    runChain(handlers, req, res, index = 0) {
        if (res.writableEnded) return;
        if (index >= handlers.length) {
            if (!res.headersSent) res.status(404).json({ error: 'Not Found' });
            return;
        }
        const next = (err) => {
            if (err) return this.handleError(err, req, res);
            this.runChain(handlers, req, res, index + 1);
        };
        try {
            const result = handlers[index](req, res, next);
            if (result && typeof result.catch === 'function') result.catch(next);
        } catch (err) { next(err); }
    }

    handleError(err, req, res) {
        console.error('❌ Error:', err.message);
        if (res.writableEnded) return;
        res.status(err.statusCode || 500).json({ error: err.message || 'Internal Server Error' });
    }

    listen(port, callback) {
        const server = http.createServer(async (nativeReq, nativeRes) => {
            try {
                const req = await parseRequest(nativeReq);
                const res = wrapResponse(nativeRes);
                const route = this.findRoute(req.method, req.url);
                if (route) req.params = route.params;
                const handlers = route
                    ? [...this.middlewares, ...route.handlers]
                    : [...this.middlewares];
                this.runChain(handlers, req, res);
            } catch (err) {
                this.handleError(err, { url: nativeReq.url }, wrapResponse(nativeRes));
            }
        });
        server.listen(port, callback);
        return server;
    }
}

module.exports = Application;