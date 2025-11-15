import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    username: {
      type: String,
      unique: true,
      minlength: 5,
      maxlength: 20,
      trim: true,
      requried: true,
      lowercase: true,
      match: /^[a-zA-Z0-9_]+$/,
    },
    password: {
      type: String,
      required: true,
      minlength: 5,
    },
    image: {
      type: String,
      default: "/images/no-image.jpg",
    },
    articles: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Article",
        default: [],
      },
    ],
    bio: {
      type: String,
      default: "",
    },
    followers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: [],
      },
    ],
    following: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: [],
      },
    ],
    cover: {
      type: String,
      default: "/images/no-image.jpg",
    },
    bookmark: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Bookmark",
        default: [],
      },
    ],
    isActive: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const RESERVED_USERNAMES = ["admin", "superadmin", "user", "superuser", "note"];

UserSchema.path("username").validate((value) => {
  return !RESERVED_USERNAMES.includes(value.toLowerCase());
}, "This username is not allowed.");

export default mongoose.model("User", UserSchema);
