import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/GenerateToken.js";

export const registerUser = async (req, res) => {
  if (!req?.body?.name || !req?.body?.email || !req?.body?.password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const { name, email, password } = req.body;

  const userExists = await prisma.user.findUnique({ where: { email: email } });

  if (userExists) {
    return res
      .status(400)
      .json({ message: "The user with this email already exists." });
  }
  const salt = await bcrypt.genSalt(10);
  const hashedPasword = await bcrypt.hash(password, salt);

  // create user
  const user = await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPasword,
    },
  });
  res.status(201).json({
    status: "success",
    data: {
      id: user.id,
      name: name,
      email: email,
    },
  });
};
export const userLogin = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const user = await prisma.user.findUnique({ where: { email: email } });

  if (!user) {
    return res
      .status(404)
      .json({ message: "The user with this email does not exist." });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Password doesn't match!",
    });
  }
  const token = generateToken(user.id, email, res);
  res.status(200).json({
    status: "success",
    data: {
      id: user.id,
      email: email,
      token: token,
    },
  });
};
export const resetPassword = async (req, res) => {
  const { email } = req.body ?? {};
  if (!email) {
    return res
      .status(400)
      .json({ message: "User with this email does not exist." });
  }
  const validEmail = await prisma.user.findUnique({
    where: { email: email },
  });
  if (!validEmail) {
    return res
      .status(400)
      .json({ message: "User with this email does not exist." });
  }

  res.json({
    message: "Reset password request",
  });
};
export const forgetPassword = async (req, res) => {
  res.json({
    message: "Forget password request",
  });
};
export const userLogout = async (req, res) => {
  res.cookie("jwt", "", { httpOnly: true, expires: new Date(0) });
  res.status(200).json({
    message: "Logout Successfull",
  });
};
