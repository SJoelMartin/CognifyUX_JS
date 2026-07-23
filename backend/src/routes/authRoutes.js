import express from "express";

const router = express.Router();

import {
    registerCompany,
    loginCompany,
    refreshAccessToken,
    getProfile
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

router.post( "/register", registerCompany );

router.post( "/", loginCompany );

router.post( "/refresh", refreshAccessToken );

router.get( "/me", authMiddleware, getProfile );

export default router;