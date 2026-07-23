import express from "express";

import { ingestEvents } from "../controllers/eventController.js";

const router = express.Router();

router.post( "/", ingestEvents );

export default router;