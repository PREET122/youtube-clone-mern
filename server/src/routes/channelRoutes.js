import express from "express";
import {
  createChannel,
  getChannelById,
  getMyChannel
} from "../controllers/channelController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, asyncHandler(createChannel));
router.get("/mine", protect, asyncHandler(getMyChannel));
router.get("/:id", asyncHandler(getChannelById));

export default router;
