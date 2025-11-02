import { Schema, model } from "mongoose";

const AvatarSchema = new Schema(
  {
    link: {
      type: String,
      required: true,
      default: "https://i.imgur.com/qGsYvAK.png",
    },
  },
  { timestamps: true }
);

const Avatar = model("Avatar", AvatarSchema);

export default Avatar;