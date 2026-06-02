import express from "express";
import {
  addComment,
  deleteComment,
  getComments,
  updateComment
} from "../controllers/commentController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:videoId", asyncHandler(getComments));
router.post("/:videoId", protect, asyncHandler(addComment));
router.put("/:commentId", protect, asyncHandler(updateComment));
router.delete("/:commentId", protect, asyncHandler(deleteComment));

export default router;
