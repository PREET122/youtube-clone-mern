import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const blankVideo = {
  title: "",
  thumbnailUrl: "",
  videoUrl: "",
  description: "",
  category: "Coding"
};

export default function ChannelPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [channelForm, setChannelForm] = useState({ channelName: "", description: "" });
  const [videoForm, setVideoForm] = useState(blankVideo);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const isPublicView = Boolean(id);
  const isOwner = !isPublicView || channel?.owner?._id === user?._id;

  async function loadChannel() {
    try {
      const { data } = await api.get(isPublicView ? `/channels/${id}` : "/channels/mine");
      setChannel(data.channel);
      setVideos(data.videos);
    } catch (error) {
      setChannel(null);
    }
  }

  useEffect(() => {
    loadChannel();
  }, [id]);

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

  if (!channel && !isPublicView) {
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

  if (!channel) {
    return <main className="page">Channel not found.</main>;
  }

  return (
    <main className="page channel-page">
      <section className="channel-banner">
        <h1>{channel.channelName}</h1>
        <p>{channel.description}</p>
        <span>{channel.subscribers?.length || 0} subscribers</span>
      </section>

      {message && <p className="success">{message}</p>}

      {isOwner && <form className="simple-form" onSubmit={submitVideo}>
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
      </form>}

      <section className="manage-list">
        <h2>{isOwner ? "Your videos" : "Channel videos"}</h2>
        {videos.map((video) => (
          <article key={video._id} className="manage-video">
            <img src={video.thumbnailUrl} alt={video.title} />
            <div>
              <Link to={`/video/${video._id}`}>
                <h3>{video.title}</h3>
              </Link>
              <p>{video.category}</p>
            </div>
            {isOwner && <button onClick={() => editVideo(video)}>Edit</button>}
            {isOwner && <button onClick={() => deleteVideo(video._id)}>Delete</button>}
          </article>
        ))}
      </section>
    </main>
  );
}
