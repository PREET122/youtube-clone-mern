import { useEffect, useState } from "react";
import api from "../api/api.js";
import Sidebar from "../components/Sidebar.jsx";
import VideoCard from "../components/VideoCard.jsx";

const filters = ["All", "Coding", "Frontend", "Database", "Lifestyle", "Productivity", "Music"];

export default function HomePage({ searchText, sidebarOpen }) {
  const [videos, setVideos] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVideos() {
      setLoading(true);
      const { data } = await api.get("/videos", {
        params: {
          search: searchText,
          category: activeFilter
        }
      });
      setVideos(data);
      setLoading(false);
    }

    fetchVideos();
  }, [searchText, activeFilter]);

  return (
    <div className="home-layout">
      <Sidebar open={sidebarOpen} />
      <main className="page">
        <div className="filter-row">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "active-filter" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {loading ? (
          <p>Loading videos...</p>
        ) : (
          <section className="video-grid">
            {videos.map((video) => (
              <VideoCard key={video._id} video={video} />
            ))}
            {!videos.length && <p>No videos found.</p>}
          </section>
        )}
      </main>
    </div>
  );
}
