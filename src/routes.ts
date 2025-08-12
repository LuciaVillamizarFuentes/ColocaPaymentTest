import express from "express";
import { authMiddleware } from "./middleware/auth";
import { rateLimitMiddleware } from "./middleware/rateLimit";
import { webhookController } from "./dependencies";
import { initiateOperation } from "./controllers/operationController";
import { login } from "./controllers/authController";

export const router = express.Router();

router.post("/auth/login", express.json(), login);
router.post(
  "/operations/initiate",
  authMiddleware,
  rateLimitMiddleware,
  express.json(),
  initiateOperation
);
router.post(
  "/webhook",
  authMiddleware,
  rateLimitMiddleware,
  express.json(),
  webhookController.initiateOperationwebHook
);
