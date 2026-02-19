import express from "express";
import cornController from "../controllers/cornController.js";
import sessionController from "../controllers/sessionController.js";

const router = express.Router();

router.post("/session", sessionController.createSession);

router.get("/corn/:sessionId", cornController.getTotalCorns);

router.put("/corn/:sessionId", cornController.purchaseCorn);

export default router;
