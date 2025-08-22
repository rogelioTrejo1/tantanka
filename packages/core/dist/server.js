"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Server = void 0;
const node_http_1 = require("node:http");
const request_1 = require("./request");
const response_1 = require("./response");
class Server {
    constructor() {
        this.requestListener = async (req, res) => {
            const key = `${req.method}: ${req.url}`;
            const handlers = this.routes.get(key) || [];
            const stack = [...this.middlewares, ...handlers];
            let idx = 0;
            const next = async (error) => {
                if (error) {
                    res.statusCode = 500;
                    res.writeHead(res.statusCode, ...[{
                            "content-type": "text/html"
                        }]);
                    res.end(error);
                    return;
                }
                const layer = stack[idx];
                if (layer) {
                    if (layer.length === 3) {
                        await layer(req, res, next);
                    }
                    else {
                        await layer(req, res);
                    }
                }
                idx += 1;
            };
            await next();
            if (!res.writableEnded) {
                res.statusCode = 404;
                res.writeHead(res.statusCode, ...[{
                        "content-type": "text/html"
                    }]);
                res.end(`${key} not found`);
            }
        };
        this.server = (0, node_http_1.createServer)(async (req, res) => {
            const request = Object.setPrototypeOf(req, request_1.Request.prototype);
            const response = Object.setPrototypeOf(res, response_1.Response.prototype);
            await this.requestListener(request, response);
        });
        this.routes = new Map();
        this.middlewares = [];
        this.vars = new Map();
    }
    setVars(name, value) {
        this.vars.set(name, value);
    }
    getVars(name) {
        return this.vars.get(name);
    }
    use(middleware) {
        this.middlewares.push(middleware);
    }
    get(path, ...handlers) {
        if (typeof path === "string") {
            this.routes.set(`GET: ${path}`, handlers);
        }
        else {
            this.routes.set(`GET: __REXEXP__${path.source}`, handlers);
        }
    }
    listen(port, callback) {
        this.server.listen(port, callback);
    }
    close(callback) {
        this.server.close(callback);
    }
}
exports.Server = Server;
