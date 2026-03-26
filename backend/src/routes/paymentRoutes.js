import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { getPayment, postPayment } from "../controllers/PaymentController.js";
const router = express.Router();
router.use(authMiddleware);
router.route("/").post(postPayment).get(getPayment);

export default router;
