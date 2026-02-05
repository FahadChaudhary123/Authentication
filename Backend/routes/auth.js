import express from "express";
import {
  googleAuth,
  githubRedirect,
  githubCallback,
  facebookRedirect,
  facebookCallback,
  microsoftRedirect,
  microsoftCallback,
} from "../controllers/authController.js";

const router = express.Router();

/* Google */
router.post("/google", googleAuth);

/* GitHub */
router.get("/github", githubRedirect);
router.get("/github/callback", githubCallback);

/* Facebook */
router.get("/facebook", facebookRedirect);
router.get("/facebook/callback", facebookCallback);

/* Microsoft */
router.get("/microsoft", microsoftRedirect);
router.get("/microsoft/callback", microsoftCallback);

export default router;
