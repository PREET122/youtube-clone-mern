import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
  return (
    <Link className="video-card" to={`/video/${video._id}`}>
      <img src={video.thumbnailUrl} alt={video.title} />
      <div className="video-info">
        <h3>{video.title}</h3>
        <p>{video.channel?.channelName || "Unknown Channel"}</p>
        <span>{Number(video.views).toLocaleString()} views</span>
      </div>
    </Link>
  );
}
