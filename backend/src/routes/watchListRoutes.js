import express from "express";
import {
  addWatchList,
  getWatchList,
  deleteWatchList,
} from "../controllers/watchListController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validateRequests } from "../middlewares/validateRequests.js";
import { addToWatchListSchema } from "../validators/watchListValidators.js";
const router = express.Router();
router.use(authMiddleware);
router
  .route("/")
  .post(validateRequests(addToWatchListSchema), addWatchList)
  .get(getWatchList)
  .delete(deleteWatchList);
export default router;
