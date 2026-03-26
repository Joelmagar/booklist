import express from "express";
import {
  registerUser,
  forgetPassword,
  resetPassword,
  userLogin,
  userLogout,
} from "../controllers/UserController.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", userLogin);
router.post("/forgetpassword", forgetPassword);
router.post("/resetpassword", resetPassword);
router.post("/logout", userLogout);

export default router;
