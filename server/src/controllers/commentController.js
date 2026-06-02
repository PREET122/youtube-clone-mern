import Comment from "../models/Comment.js";
import Video from "../models/Video.js";

export async function getComments(req, res) {
  const comments = await Comment.find({ video: req.params.videoId })
    .populate("user", "username avatar")
    .sort({ createdAt: -1 });

  res.json(comments);
}

export async function addComment(req, res) {
  const { text } = req.body;
  const video = await Video.findById(req.params.videoId);

  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  if (!text?.trim()) {
    return res.status(400).json({ message: "Comment cannot be empty" });
  }

  const comment = await Comment.create({
    video: video._id,
    user: req.user._id,
    text
  });

  const populated = await comment.populate("user", "username avatar");
  res.status(201).json(populated);
}

export async function updateComment(req, res) {
  const comment = await Comment.findById(req.params.commentId);

  if (!comment) {
    return res.status(404).json({ message: "Comment not found" });
  }

  if (comment.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can edit only your comments" });
  }

  comment.text = req.body.text;
  await comment.save();

  const populated = await comment.populate("user", "username avatar");
  res.json(populated);
}

export async function deleteComment(req, res) {
  const comment = await Comment.findById(req.params.commentId);

  if (!comment) {
    return res.status(404).json({ message: "Comment not found" });
  }

  if (comment.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can delete only your comments" });
  }

  await comment.deleteOne();
  res.json({ message: "Comment deleted" });
}
