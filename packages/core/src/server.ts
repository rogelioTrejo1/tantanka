// Dependencias
import { IncomingMessage, ServerResponse, createServer} from "node:http";

/**
 * 
 */
export class Server {
  /**
   * Funcion principal, para la ejecución de aplica
   * @param req
   * @param res
   */
  private requestListener = async(req: Request, res: Response) => {
    const key = `${req.method}:${req.url}`;
    const handlers = this.routes.get(key);

    if (handlers) {
      for (const handler of handlers) {
        if (handler instanceof Promise) await handler(req, res);
        else handler(req, res);
      }
    } else {
      res.statusCode = 404;
      res.end(`${key} not found`);
    }
  };
  
  private server = createServer(this.requestListener);
  private routes: Map<string, Handler[]> = new Map();
  private vars: Map<string, string> = new Map();

  constructor(){}

  /**
   * 
   * @param name
   * @param value
   */
  public setVars(name: string, value: string) {
    this.vars.set(name, value);
  }

  public getVars(name: string) {
    return this.vars.get(name);
  }

  /**
   * 
   * @param path 
   * @param handlers 
   */
  // Definición de funciones 2
  public get(path: string, handler: Handler): Promise<void> | void | Response | Promise<Response>;
  public get(path: RegExp, Handler: Handler): Promise<void> | void | Response | Promise<Response>;
  public get(path: string | RegExp, ...handlers: Handler[]) {
    if (typeof path === "string") {
      
      this.routes.set(`GET:${path}`, handlers);
      
    } else {
      this.routes.set(`GET:__REXEXP__${path.source}`, handlers);
    }
  }

  /**
   *
   * @param callback
   */
  public listen(port: number,callback?: () => void): void {
    this.server.listen(port, callback);
  }
}

// Type Definitions
export type Request = IncomingMessage & { params?: Record<string, string> };
export type Response = ServerResponse;
export type Handler = (req: Request, res: Response) => Promise<void> | void | Response | Promise<Response>;