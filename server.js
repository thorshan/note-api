import dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT || 5000;
import http from "http";
import { Server } from "socket.io";
import { socketHandler } from "./socket.js";
import app from "./app.js";

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

socketHandler(io);

server.listen(PORT, () =>
  console.log(`SERVER IS RUNNING ON http://localhost:${PORT}`),
);
