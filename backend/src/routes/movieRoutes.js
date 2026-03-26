import express from "express";
import { addMovie, getMovies } from "../controllers/MovieController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();
router.use(authMiddleware);
router.route("/").post(addMovie).get(getMovies);

export default router;
