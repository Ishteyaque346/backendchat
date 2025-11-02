import pkg from "jsonwebtoken";
const { verify } = pkg;
import User from "../models/userModel.js";

const profileController = async (req, res) => {
  const token = req.cookies?.authToken;
  if (!token) return res.status(401).json("no token");
  try {
    const userData = verify(token, process.env.JWTPRIVATEKEY);
    const user = await User.findById(userData._id);
    return res.json(user);
  } catch (err) {
    return res.status(401).json("invalid token");
  }
};

const profileUpdate = async (req, res) => {
  const token = req.cookies?.authToken;
  if (!token) return res.status(401).json("no token");
  try {
    const userData = verify(token, process.env.JWTPRIVATEKEY);
    const { firstName, lastName, email, avatarLink } = req.body;
    const user = await User.findById(userData._id);
    if (!user) return res.status(404).json("user not found");
    user.firstName = firstName ?? user.firstName;
    user.lastName = lastName ?? user.lastName;
    user.email = email ?? user.email;
    user.avatarLink = avatarLink ?? user.avatarLink;
    await user.save();
    return res.json(user);
  } catch (err) {
    return res.status(401).json("invalid token");
  }
};

export { profileController, profileUpdate };
