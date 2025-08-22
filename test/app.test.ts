import * as request from "supertest";
import { Server } from "../packages/core/src/server";

describe("TatankaServer", () => {
  let server: Server;
  const urlServer = "http://localhost:3000";

  beforeAll(() => {
    server = new Server();
    server.get("/", (_req, res) => {
      res.status(201)
        .send("Hola mundo");
    });
    server.get("/json", (_, res) => {
      res.json({ hello: "world" });
    });

    server.listen(3000);
  });

  it("should return Hello World", async() => {
    const response = await request(urlServer).get("/");

    expect(response.status).toBe(201);
    expect(response.text).toBe("Hola mundo");
    expect(response.header["content-type"]).toBe("text/html");
  });

  it("should retun JSON Response", async() => {
    const response = await request(urlServer).get("/json");
    
    expect(response.status).toBe(200);
    expect(response.text).toBe(JSON.stringify({ hello: "world" }));
    expect(response.header["content-type"]).toBe("application/json");

  });

  it("should be a not found route", async() => {
    const response = await request(urlServer).get("/otherWord");

    expect(response.status).toBe(404);
    expect(response.text).toBe("GET: /otherWord not found");
    expect(response.header["content-type"]).toBe("text/html");
  });

  it();

  afterAll(() => {
    server.close();
  });
});
