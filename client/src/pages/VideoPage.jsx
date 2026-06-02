import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function VideoPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadVideo() {
      const [videoResult, commentResult] = await Promise.all([
        api.get(`/videos/${id}`),
        api.get(`/comments/${id}`)
      ]);
      setVideo(videoResult.data);
      setComments(commentResult.data);
    }

    loadVideo();
  }, [id]);

  async function react(type) {
    if (!user) {
      setMessage("Please login to like or dislike");
      return;
    }

    const { data } = await api.post(`/videos/${id}/react`, { type });
    setVideo(data);
  }

  async function addComment(event) {
    event.preventDefault();
    if (!user) {
      setMessage("Please login to comment");
      return;
    }

    const { data } = await api.post(`/comments/${id}`, { text });
    setComments([data, ...comments]);
    setText("");
  }

  async function saveComment(commentId) {
    const { data } = await api.put(`/comments/${commentId}`, { text: editingText });
    setComments(comments.map((comment) => (comment._id === commentId ? data : comment)));
    setEditingId(null);
    setEditingText("");
  }

  async function removeComment(commentId) {
    await api.delete(`/comments/${commentId}`);
    setComments(comments.filter((comment) => comment._id !== commentId));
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
        <p className="channel-name">{video.channel?.channelName}</p>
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
    </main>
  );
}
