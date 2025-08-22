import { Request } from "./request";
import { Response } from "./response";
export declare class Server {
    private requestListener;
    private server;
    private routes;
    private middlewares;
    private vars;
    constructor();
    setVars(name: string, value: string): void;
    getVars(name: string): string | undefined;
    use(middleware: Middleware): void;
    get(path: string, handler: Handler): HandleResponse;
    get(path: RegExp, Handler: Handler): HandleResponse;
    listen(port: number, callback?: () => void): void;
    close(callback?: (error?: Error) => void): void;
}
export type HandleResponse = Promise<void> | void | Response | Promise<Response>;
export type Middleware = (req: Request, res: Response, next: () => HandleResponse) => HandleResponse;
export type Handler = (req: Request, res: Response) => HandleResponse;
export type NextFunction<T = Error> = (error?: T) => HandleResponse;
