import Video from "../models/Video.js";
import Channel from "../models/Channel.js";
import Comment from "../models/Comment.js";

function videoQuery(req) {
  const query = {};
  const search = req.query.search?.trim();
  const category = req.query.category?.trim();

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  if (category && category !== "All") {
    query.category = category;
  }

  return query;
}

function populateVideo(query) {
  return query
    .populate("channel", "channelName subscribers owner")
    .populate("uploader", "username avatar");
}

export async function getVideos(req, res) {
  const videos = await Video.find(videoQuery(req))
    .populate("channel", "channelName")
    .populate("uploader", "username")
    .sort({ createdAt: -1 });

  res.json(videos);
}

export async function getVideoById(req, res) {
  const video = await populateVideo(Video.findById(req.params.id));

  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  video.views += 1;
  await video.save();

  const populatedVideo = await populateVideo(Video.findById(video._id));
  res.json(populatedVideo);
}

export async function createVideo(req, res) {
  const channel = await Channel.findOne({ owner: req.user._id });

  if (!channel) {
    return res.status(400).json({ message: "Create a channel before uploading videos" });
  }

  const video = await Video.create({
    ...req.body,
    channel: channel._id,
    uploader: req.user._id
  });

  res.status(201).json(video);
}

export async function updateVideo(req, res) {
  const video = await Video.findById(req.params.id);

  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  if (video.uploader.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can edit only your videos" });
  }

  Object.assign(video, req.body);
  await video.save();

  res.json(video);
}

export async function deleteVideo(req, res) {
  const video = await Video.findById(req.params.id);

  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  if (video.uploader.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can delete only your videos" });
  }

  await Comment.deleteMany({ video: video._id });
  await video.deleteOne();
  res.json({ message: "Video deleted" });
}

export async function reactToVideo(req, res) {
  const { type } = req.body;
  const video = await Video.findById(req.params.id);

  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  const userId = req.user._id.toString();
  const alreadyLiked = video.likes.some((id) => id.toString() === userId);
  const alreadyDisliked = video.dislikes.some((id) => id.toString() === userId);

  video.likes = video.likes.filter((id) => id.toString() !== userId);
  video.dislikes = video.dislikes.filter((id) => id.toString() !== userId);

  if (type === "like" && !alreadyLiked) {
    video.likes.push(req.user._id);
  }

  if (type === "dislike" && !alreadyDisliked) {
    video.dislikes.push(req.user._id);
  }

  await video.save();

  const populatedVideo = await populateVideo(Video.findById(video._id));
  res.json(populatedVideo);
}
