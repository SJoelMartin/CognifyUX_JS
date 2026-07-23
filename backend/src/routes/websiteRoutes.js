import express from "express";

const router = express.Router();

import {
    registerWebsite,
    getWebsites
} from "../controllers/websiteController.js";

import protect from "../middleware/authMiddleware.js";

router.post( "/create", protect, registerWebsite );

router.get( "/show", protect, getWebsites );

export default router;