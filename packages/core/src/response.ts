// Dependencias
import { ServerResponse } from "node:http";
import { getReasonPhrase, StatusCodes } from "http-status-codes";

// Archivos locales
import { Request } from "./request";

export class Response extends ServerResponse<Request> {
  /**
   * 
   * @param statusCode 
   * @returns 
   */
  public status(statusCode: number) {
    this.statusCode = statusCode;
    this.statusMessage = getReasonPhrase(statusCode);

    return this;
  }

  /**
   * 
   * @param body 
   */
  public send<T>(body: T) {
    this.writeHead(this.statusCode || StatusCodes.OK, ...[
      { "Content-Type": "text/html"}
    ]);
    this.end(body);
  }

  public json<T>(json: T) {
    this.writeHead(this.statusCode || StatusCodes.OK, { "content-type": "application/json" });
    this.end(JSON.stringify(json));
  }
}