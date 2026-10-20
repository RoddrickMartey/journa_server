import { Router } from "express";
import { authUserMiddleware } from "../middlewares/authMiddleware.js";
import { blockController } from "../controllers/blockController.js";
import { blockLimiter } from "../middlewares/rateLimiter.js";
import { restrictGuest } from "../middlewares/restrictGuest.js";

const router = Router();

// Toggle block / unblock a user - Moderate limit: 100 per hour
router.post(
  "/:blockedId",
  authUserMiddleware,
  blockLimiter,
  restrictGuest,
  blockController.toggleBlock,
);

export default router;
