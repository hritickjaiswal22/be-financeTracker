import { Router } from "express";
import {
  getCategories,
  createCategory,
  deleteCategory,
} from "../controllers/category.controller";
import { authenticate } from "../middlewares/auth";
import { requireRole } from "../middlewares/requireRole";

const router = Router();

router.use(authenticate);

router.get("/", getCategories);
router.post("/", requireRole("ADMIN"), createCategory);
router.delete("/:id", requireRole("ADMIN"), deleteCategory);

export default router;
