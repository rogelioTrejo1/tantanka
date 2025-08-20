import { createServer } from "node:http";
export class Server {
    constructor() {
        this.requestListener = async (req, res) => {
            const key = `${req.method}:${req.url}`;
            const handlers = this.routes.get(key);
            if (handlers) {
                for (const handler of handlers) {
                    if (handler instanceof Promise)
                        await handler(req, res);
                    else
                        handler(req, res);
                }
            }
            else {
                res.statusCode = 404;
                res.end(`${key} not found`);
            }
        };
        this.server = createServer(this.requestListener);
        this.routes = new Map();
        this.vars = new Map();
    }
    setVars(name, value) {
        this.vars.set(name, value);
    }
    getVars(name) {
        return this.vars.get(name);
    }
    get(path, ...handlers) {
        if (typeof path === "string") {
            this.routes.set(`GET:${path}`, handlers);
        }
        else {
            this.routes.set(`GET:__REXEXP__${path.source}`, handlers);
        }
    }
    listen(port, callback) {
        this.server.listen(port, callback);
    }
}
