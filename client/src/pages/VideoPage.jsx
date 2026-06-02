import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import VideoCard from "../components/VideoCard.jsx";

export default function VideoPage() {
  const { id } = useParams();
  const { user, logout } = useAuth();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [message, setMessage] = useState("");
  const [relatedVideos, setRelatedVideos] = useState([]);
  const isSubscribed = video?.channel?.subscribers?.some((subscriberId) => subscriberId === user?._id);

  useEffect(() => {
    async function loadVideo() {
      const [videoResult, commentResult, relatedResult] = await Promise.all([
        api.get(`/videos/${id}`),
        api.get(`/comments/${id}`),
        api.get("/videos")
      ]);
      setVideo(videoResult.data);
      setComments(commentResult.data);
      setRelatedVideos(relatedResult.data.filter((item) => item._id !== id).slice(0, 4));
    }

    loadVideo();
  }, [id]);

  function showApiError(error, fallback) {
    if (error.response?.status === 401) {
      logout();
      setMessage("Your session expired. Please login again.");
      return;
    }

    setMessage(error.response?.data?.message || fallback);
  }

  async function react(type) {
    if (!user) {
      setMessage("Please login to like or dislike");
      return;
    }

    try {
      const { data } = await api.post(`/videos/${id}/react`, { type });
      setVideo(data);
      setMessage("");
    } catch (error) {
      showApiError(error, "Could not update reaction");
    }
  }

  async function addComment(event) {
    event.preventDefault();
    if (!user) {
      setMessage("Please login to comment");
      return;
    }

    if (!text.trim()) {
      setMessage("Write a comment first");
      return;
    }

    try {
      const { data } = await api.post(`/comments/${id}`, { text });
      setComments([data, ...comments]);
      setText("");
      setMessage("");
    } catch (error) {
      showApiError(error, "Could not add comment");
    }
  }

  async function saveComment(commentId) {
    try {
      const { data } = await api.put(`/comments/${commentId}`, { text: editingText });
      setComments(comments.map((comment) => (comment._id === commentId ? data : comment)));
      setEditingId(null);
      setEditingText("");
      setMessage("");
    } catch (error) {
      showApiError(error, "Could not save comment");
    }
  }

  async function removeComment(commentId) {
    try {
      await api.delete(`/comments/${commentId}`);
      setComments(comments.filter((comment) => comment._id !== commentId));
      setMessage("");
    } catch (error) {
      showApiError(error, "Could not delete comment");
    }
  }

  async function toggleSubscribe() {
    if (!user) {
      setMessage("Please login to subscribe");
      return;
    }

    try {
      const { data } = await api.post(`/channels/${video.channel._id}/subscribe`);
      setVideo({ ...video, channel: data });
      setMessage("");
    } catch (error) {
      showApiError(error, "Could not update subscription");
    }
  }

  if (!video) {
    return <main className="page">Loading video...</main>;
  }

  return (
    <main className="watch-page">
      <section className="player-area">
        <video controls src={video.videoUrl} poster={video.thumbnailUrl}></video>
        <h1>{video.title}</h1>
        <div className="video-actions">
          <span>{Number(video.views).toLocaleString()} views</span>
          <button onClick={() => react("like")}>Like {video.likes?.length || 0}</button>
          <button onClick={() => react("dislike")}>Dislike {video.dislikes?.length || 0}</button>
        </div>
        <div className="watch-channel-row">
          <Link className="channel-name" to={`/channel/${video.channel?._id}`}>
            {video.channel?.channelName}
          </Link>
          <span>{video.channel?.subscribers?.length || 0} subscribers</span>
          {user?._id !== video.channel?.owner && (
            <button onClick={toggleSubscribe}>{isSubscribed ? "Subscribed" : "Subscribe"}</button>
          )}
        </div>
        <p>{video.description}</p>
      </section>

      <section className="comments-box">
        <h2>Comments</h2>
        {message && <p className="error">{message}</p>}
        <form onSubmit={addComment} className="comment-form">
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Add a comment"
          />
          <button type="submit">Comment</button>
        </form>
        {comments.map((comment) => (
          <article className="comment" key={comment._id}>
            <b>{comment.user?.username || "User"}</b>
            {editingId === comment._id ? (
              <div className="edit-row">
                <input
                  value={editingText}
                  onChange={(event) => setEditingText(event.target.value)}
                />
                <button onClick={() => saveComment(comment._id)}>Save</button>
              </div>
            ) : (
              <p>{comment.text}</p>
            )}
            {user?._id === comment.user?._id && (
              <div className="small-actions">
                <button onClick={() => {
                  setEditingId(comment._id);
                  setEditingText(comment.text);
                }}>
                  Edit
                </button>
                <button onClick={() => removeComment(comment._id)}>Delete</button>
              </div>
            )}
          </article>
        ))}
      </section>

      <section className="related-box">
        <h2>More videos</h2>
        {relatedVideos.map((item) => (
          <VideoCard key={item._id} video={item} />
        ))}
      </section>
    </main>
  );
}
