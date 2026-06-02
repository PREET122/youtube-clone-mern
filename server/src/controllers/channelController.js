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

export async function toggleSubscribe(req, res) {
  const channel = await Channel.findById(req.params.id);

  if (!channel) {
    return res.status(404).json({ message: "Channel not found" });
  }

  if (channel.owner.toString() === req.user._id.toString()) {
    return res.status(400).json({ message: "You cannot subscribe to your own channel" });
  }

  const userId = req.user._id.toString();
  const alreadySubscribed = channel.subscribers.some((id) => id.toString() === userId);

  if (alreadySubscribed) {
    channel.subscribers = channel.subscribers.filter((id) => id.toString() !== userId);
  } else {
    channel.subscribers.push(req.user._id);
  }

  await channel.save();
  res.json(channel);
}
