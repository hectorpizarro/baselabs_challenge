import express from "express";
import cornController from "../controllers/cornController.js";
import sessionController from "../controllers/sessionController.js";
import { authenticate } from "../middleware/auth.js";

// App API routes, no CORS protection as app and FE share same origin

const router = express.Router();

// Public routes

router.post("/session", sessionController.createSession);

// Authenticated routes

router.get("/corn", authenticate, cornController.getTotalCorns);

router.post("/corn", authenticate, cornController.purchaseCorn);

export default router;
