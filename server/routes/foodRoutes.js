import express from "express";
import {
  addFood,
  getTodayFood,
  getFoodHistory,
  updateFood,
  deleteFood,
} from "../controllers/foodController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.post("/", addFood);
router.get("/today", getTodayFood);
router.get("/history", getFoodHistory);
router.put("/:id", updateFood);
router.delete("/:id", deleteFood);

export default router;
