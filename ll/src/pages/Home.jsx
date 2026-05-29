import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "./Home.css";

const defaultMedia =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200";

const Home = () => {
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const [media, setMedia] = useState(
    localStorage.getItem("media") || defaultMedia
  );

  const [mediaType, setMediaType] =
    useState("image");

  useEffect(() => {
    const storedMedia = localStorage.getItem("media");
    if (storedMedia) {
      setMedia(storedMedia);
    }
  }, []);

  const handleUpload = e => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setMedia(url);
    localStorage.setItem("media", url);

    if (file.type.startsWith("video")) {
      setMediaType("video");
    } else {
      setMediaType("image");
    }
  };

  return (
    <Layout>
      <div className="home-page">
        {mediaType === "video" ? (
          <video
            src={media}
            autoPlay
            loop
            muted
            className="background-media"
          />
        ) : (
          <img
            src={media}
            alt="background"
            className="background-media"
          />
        )}

        <div className="overlay">
          <div className="welcome-block">
            <p className="greeting">Welcome to</p>
            <h1>{user.name || "Employee Portal"}</h1>
          </div>

          <label className="upload-button">
            Replace media
            <input
              type="file"
              accept="image/*,video/*"
              hidden
              onChange={handleUpload}
            />
          </label>
        </div>
      </div>
    </Layout>
  );
};

export default Home;