import jwt from "jsonwebtoken";

export const generateToken = (userId, email, res) => {
  const payload = { id: userId, email };

  const token = jwt.sign(payload, process.env.JWTSECRET, {
    expiresIn: process.env.JWTEXPIRE || "7d",
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return token;
};
