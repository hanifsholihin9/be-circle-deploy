import { Server } from "socket.io";

let io: Server;

export const initSocket = (httpServer: any) => {
  io = new Server(httpServer, {
    cors: {
      origin: ["http://localhost:5173", "http://localhost:3001"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("client connected", socket.id);

    socket.on("chat message", (msg) => {
      console.log("message:", msg);

      // broadcast
      io.emit("chat message", msg);
    });
  });

  return io;
};

export const getio = () => {
  if (!io) throw new Error("Socket.IO belum di-init");
  return io;
};
