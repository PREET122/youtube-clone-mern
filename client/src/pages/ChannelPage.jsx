import { useEffect, useState } from "react";
import api from "../api/api.js";

const blankVideo = {
  title: "",
  thumbnailUrl: "",
  videoUrl: "",
  description: "",
  category: "Coding"
};

export default function ChannelPage() {
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [channelForm, setChannelForm] = useState({ channelName: "", description: "" });
  const [videoForm, setVideoForm] = useState(blankVideo);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  async function loadChannel() {
    try {
      const { data } = await api.get("/channels/mine");
      setChannel(data.channel);
      setVideos(data.videos);
    } catch (error) {
      setChannel(null);
    }
  }

  useEffect(() => {
    loadChannel();
  }, []);

  async function createChannel(event) {
    event.preventDefault();
    const { data } = await api.post("/channels", channelForm);
    setChannel(data);
    setMessage("Channel created");
  }

  async function submitVideo(event) {
    event.preventDefault();
    setMessage("");

    if (editingId) {
      const { data } = await api.put(`/videos/${editingId}`, videoForm);
      setVideos(videos.map((video) => (video._id === editingId ? data : video)));
      setEditingId(null);
      setMessage("Video updated");
    } else {
      const { data } = await api.post("/videos", videoForm);
      setVideos([data, ...videos]);
      setMessage("Video uploaded");
    }

    setVideoForm(blankVideo);
  }

  function editVideo(video) {
    setEditingId(video._id);
    setVideoForm({
      title: video.title,
      thumbnailUrl: video.thumbnailUrl,
      videoUrl: video.videoUrl,
      description: video.description,
      category: video.category
    });
  }

  async function deleteVideo(id) {
    await api.delete(`/videos/${id}`);
    setVideos(videos.filter((video) => video._id !== id));
  }

  if (!channel) {
    return (
      <main className="page channel-page">
        <form className="simple-form" onSubmit={createChannel}>
          <h1>Create your channel</h1>
          <input
            value={channelForm.channelName}
            onChange={(event) => setChannelForm({ ...channelForm, channelName: event.target.value })}
            placeholder="Channel name"
            required
          />
          <textarea
            value={channelForm.description}
            onChange={(event) => setChannelForm({ ...channelForm, description: event.target.value })}
            placeholder="Channel description"
          ></textarea>
          <button type="submit">Create Channel</button>
        </form>
      </main>
    );
  }

  return (
    <main className="page channel-page">
      <section className="channel-banner">
        <h1>{channel.channelName}</h1>
        <p>{channel.description}</p>
        <span>{channel.subscribers} subscribers</span>
      </section>

      {message && <p className="success">{message}</p>}

      <form className="simple-form" onSubmit={submitVideo}>
        <h2>{editingId ? "Edit video" : "Upload video"}</h2>
        <input
          value={videoForm.title}
          onChange={(event) => setVideoForm({ ...videoForm, title: event.target.value })}
          placeholder="Video title"
          required
        />
        <input
          value={videoForm.thumbnailUrl}
          onChange={(event) => setVideoForm({ ...videoForm, thumbnailUrl: event.target.value })}
          placeholder="Thumbnail URL"
          required
        />
        <input
          value={videoForm.videoUrl}
          onChange={(event) => setVideoForm({ ...videoForm, videoUrl: event.target.value })}
          placeholder="Video URL"
          required
        />
        <select
          value={videoForm.category}
          onChange={(event) => setVideoForm({ ...videoForm, category: event.target.value })}
        >
          <option>Coding</option>
          <option>Frontend</option>
          <option>Database</option>
          <option>Lifestyle</option>
          <option>Productivity</option>
          <option>Music</option>
        </select>
        <textarea
          value={videoForm.description}
          onChange={(event) => setVideoForm({ ...videoForm, description: event.target.value })}
          placeholder="Description"
        ></textarea>
        <button type="submit">{editingId ? "Save Video" : "Upload Video"}</button>
      </form>

      <section className="manage-list">
        <h2>Your videos</h2>
        {videos.map((video) => (
          <article key={video._id} className="manage-video">
            <img src={video.thumbnailUrl} alt={video.title} />
            <div>
              <h3>{video.title}</h3>
              <p>{video.category}</p>
            </div>
            <button onClick={() => editVideo(video)}>Edit</button>
            <button onClick={() => deleteVideo(video._id)}>Delete</button>
          </article>
        ))}
      </section>
    </main>
  );
}
