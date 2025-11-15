import User from "./models/User.js";
export const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected : ", socket.id);

    // Show when user is online
    socket.on("userOnline", async (userId) => {
      socket.data.userId = userId;
      if (!userId) return;
      await User.findByIdAndUpdate(userId, { isActive: true });
      console.log(`User : ${userId} is active`);
    });

    socket.on("disconnect", async () => {
      console.log("User disconnected : ", socket.id);

      // User disconnected
      if (socket.userId) {
        const userId = socket.data.userId;
        await User.findByIdAndUpdate(userId, { isActive: false });
        console.log(`User : ${userId} set to inactive`);
      }
    });
  });
};
