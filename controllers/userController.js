import User from "../models/User.js";

// Get User
export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) return res.json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.stauts(500).json({ message: `Error getting user : ${err.message}` });
  }
};

// Update User
export const editUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { image, bio, cover, name, username } = req.body;
    const user = await User.findById(id);
    if (!user) return res.json({ message: "User not found" });
    if (image) {
      user.name = name;
    }
    if (image) {
      user.username = username;
    }
    if (image) {
      user.image = image;
    }
    if (cover) {
      user.cover = cover;
    }
    if (bio) {
      user.bio = bio;
    }
    await user.save();
    res.json({
      message: "User updated",
      user,
    });
  } catch (err) {
    res.stauts(500).json({ message: `Error editing user : ${err.message}` });
  }
};
