import { IncomingMessage, ServerResponse } from "node:http";
export declare class Server {
    private requestListener;
    private server;
    private routes;
    private vars;
    constructor();
    setVars(name: string, value: string): void;
    getVars(name: string): string | undefined;
    get(path: string, handler: Handler): Promise<void> | void | Response | Promise<Response>;
    get(path: RegExp, Handler: Handler): Promise<void> | void | Response | Promise<Response>;
    listen(port: number, callback?: () => void): void;
}
export type Request = IncomingMessage & {
    params?: Record<string, string>;
};
export type Response = ServerResponse;
export type Handler = (req: Request, res: Response) => Promise<void> | void | Response | Promise<Response>;
