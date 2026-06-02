import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
  return (
    <article className="video-card">
      <Link to={`/video/${video._id}`}>
        <img src={video.thumbnailUrl} alt={video.title} />
      </Link>
      <div className="video-info">
        <Link to={`/video/${video._id}`}>
          <h3>{video.title}</h3>
        </Link>
        <Link className="muted-link" to={`/channel/${video.channel?._id}`}>
          {video.channel?.channelName || "Unknown Channel"}
        </Link>
        <span>{Number(video.views).toLocaleString()} views</span>
      </div>
    </article>
  );
}
