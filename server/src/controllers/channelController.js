import Channel from "../models/Channel.js";
import Video from "../models/Video.js";

export async function createChannel(req, res) {
  const existing = await Channel.findOne({ owner: req.user._id });

  if (existing) {
    return res.status(400).json({ message: "You already have a channel" });
  }

  const channel = await Channel.create({
    channelName: req.body.channelName,
    description: req.body.description,
    channelBanner: req.body.channelBanner,
    owner: req.user._id
  });

  res.status(201).json(channel);
}

export async function getMyChannel(req, res) {
  const channel = await Channel.findOne({ owner: req.user._id }).populate("owner", "username avatar");

  if (!channel) {
    return res.status(404).json({ message: "No channel created yet" });
  }

  const videos = await Video.find({ channel: channel._id }).sort({ createdAt: -1 });
  res.json({ channel, videos });
}

export async function getChannelById(req, res) {
  const channel = await Channel.findById(req.params.id).populate("owner", "username avatar");

  if (!channel) {
    return res.status(404).json({ message: "Channel not found" });
  }

  const videos = await Video.find({ channel: channel._id }).sort({ createdAt: -1 });
  res.json({ channel, videos });
}
