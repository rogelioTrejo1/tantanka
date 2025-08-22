// Dependencias
import { createServer, IncomingMessage, ServerResponse} from "node:http";

import { Request } from "./request";
import { Response } from "./response";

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
    const key = `${req.method}: ${req.url}`;
    const handlers = this.routes.get(key) || [];

    const stack = [...this.middlewares, ...handlers];

    let idx = 0;

    const next: NextFunction = async(error) => {
      // Se verifica si se mando un error, para cortar la funcionalidad completamente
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
          await (layer as Middleware)(req, res, next);
        } else {
          await (layer as Handler)(req, res);
        }
      }

      idx += 1;
    };

    await next();

    // If not exist some handle, send to the client a 404 http respose
    if (!res.writableEnded) {
      res.statusCode = 404;
      res.writeHead(res.statusCode, ...[{
        "content-type": "text/html"
      }]);
      res.end(`${key} not found`);
    }
  };
  
  private server = createServer(
    async(req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
    // Aquí envuelves en tus clases personalizadas
      const request = Object.setPrototypeOf(req, Request.prototype) as Request;
      const response = Object.setPrototypeOf(res, Response.prototype) as Response;

      await this.requestListener(request, response);
    }
  );
  private routes: Map<string, Handler[]> = new Map();
  private middlewares: Middleware[] = [];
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

  /**
   * 
   * @param name
   * @returns
   */
  public getVars(name: string) {
    return this.vars.get(name);
  }

  /**
   * 
   * @param middleware
   */
  public use(middleware: Middleware) {
    this.middlewares.push(middleware);
  }

  /**
   * 
   * @param path 
   * @param handlers 
   */
  // Definición de funciones 2
  public get(path: string, handler: Handler): HandleResponse;
  public get(path: RegExp, Handler: Handler): HandleResponse;
  public get(path: string | RegExp, ...handlers: Handler[]) {
    if (typeof path === "string") {
      this.routes.set(`GET: ${path}`, handlers);
    } else {
      this.routes.set(`GET: __REXEXP__${path.source}`, handlers);
    }
  }

  /**
   *
   * @param callback
   */
  public listen(port: number,callback?: () => void): void {
    this.server.listen(port, callback);
  }

  /**
   * 
   * @param callback 
   */
  public close(callback?: (error?: Error) => void) {
    this.server.close(callback);
  }
}

// Type Definitions
export type HandleResponse = Promise<void> | void | Response | Promise<Response>;
export type Middleware = (req: Request, res: Response, next: () => HandleResponse) => HandleResponse;
export type Handler = (req: Request, res: Response) => HandleResponse;
export type NextFunction<T = Error> = (error?: T) => HandleResponse;