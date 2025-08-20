import { Server } from '../../packages/core/dist/server.js';

const app = new Server() ;

app.setVars("port", 3000)

app.get("/", (_, res) => {
  res.end("<h1>Hola mundo</h1>");
});

app.listen(app.getVars('port'), () => {
  console.log(`Server on port ${app.getVars('port')}`);
});