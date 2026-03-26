import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";
import { de } from "zod/v4/locales";

export const authMiddleware = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies?.jwt) {
    token = req.cookies.jwt;
  }
  if (!token) {
    return res.status(401).json({
      message: "User not authorized.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWTSECRET);
    const user = await prisma.user.findUnique({
      where: {
        id: decoded.id,
      },
    });
    if (!user) {
      return res.status(401).json({
        message: "User does not exists.",
      });
    }
    req.user = user;
    next();
  } catch (err) {
    console.error("Got error while decoding", err);
    return res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
};
