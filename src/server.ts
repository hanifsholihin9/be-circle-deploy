import http from "http";
import { app } from "./app";
import { initSocket } from "./socket";

const PORT = process.env.PORT || 3000;

// bikin HTTP server
const httpServer = http.createServer(app);

// init socket
initSocket(httpServer);

httpServer.listen(PORT, () => {
  console.log("🚀 Server running on", PORT);
});
