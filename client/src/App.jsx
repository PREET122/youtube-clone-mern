import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import VideoPage from "./pages/VideoPage.jsx";
import ChannelPage from "./pages/ChannelPage.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  return (
    <>
      <Header
        searchText={searchText}
        onSearchChange={(value) => {
          setSearchText(value);
          navigate("/");
        }}
        onMenuClick={() => setSidebarOpen((open) => !open)}
      />
      <div className="app-body">
        <Sidebar open={sidebarOpen} />
        <Routes>
          <Route path="/" element={<HomePage searchText={searchText} />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/video/:id" element={<VideoPage />} />
          <Route path="/channel/:id" element={<ChannelPage />} />
          <Route
            path="/channel"
            element={
              <PrivateRoute>
                <ChannelPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
