import express from "express";
import {
  createVideo,
  deleteVideo,
  getVideoById,
  getVideos,
  reactToVideo,
  updateVideo
} from "../controllers/videoController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", asyncHandler(getVideos));
router.get("/:id", asyncHandler(getVideoById));
router.post("/", protect, asyncHandler(createVideo));
router.put("/:id", protect, asyncHandler(updateVideo));
router.delete("/:id", protect, asyncHandler(deleteVideo));
router.post("/:id/react", protect, asyncHandler(reactToVideo));

export default router;
