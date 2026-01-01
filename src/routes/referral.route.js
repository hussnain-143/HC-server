import express from "express";
import { updateReferralStatus, getReferrals, createReferral  } from "../controller/referral.controller.js";
import { authMiddleware } from "../middlewares/auth.js";

const referralRouter = express.Router();

referralRouter.get("/referrals", authMiddleware, getReferrals);
referralRouter.post("/referrals", authMiddleware, createReferral);
referralRouter.patch("/referrals/:id/status", authMiddleware, updateReferralStatus);

export default referralRouter;