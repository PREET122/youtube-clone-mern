import User from "../models/User.js";
import { createToken } from "../utils/createToken.js";

function sendUser(res, user, status = 200) {
  res.status(status).json({
    token: createToken(user._id),
    user: {
      _id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.avatar
    }
  });
}

export async function registerUser(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "Username, email and password are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "Email is already registered" });
  }

  const user = await User.create({ username, email, password });
  sendUser(res, user, 201);
}

export async function loginUser(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  sendUser(res, user);
}

export async function getProfile(req, res) {
  res.json({ user: req.user });
}
