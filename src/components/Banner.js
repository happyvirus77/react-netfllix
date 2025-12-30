import { useEffect, useState } from "react";
import axios from "../api/axios";
import requests from "../api/requests";
import "./Banner.css";

export default function Banner() {
  const [movie, setMovie] = useState(null);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const request = await axios.get(requests.fetchNowPlaying);

    const randomMovie =
      request.data.results[
        Math.floor(Math.random() * request.data.results.length)
      ];

    const movieId = randomMovie.id;

    const { data: movieDetail } = await axios.get(`/movie/${movieId}`, {
      params: { append_to_response: "videos" },
    });

    setMovie(movieDetail);
  };

  const truncate = (str, n) =>
    str?.length > n ? str.substring(0, n - 1) + "..." : str;

  /* =========================
     1️⃣ 아직 데이터 없음
  ========================= */
  if (!movie) {
    return <div style={{ padding: 20 }}>Loading...</div>;
  }

  /* =========================
     2️⃣ Play 클릭 후 (미구현 화면)
  ========================= */
  else if (isClicked) {
    return (
      <div className="container">
        <div className="videoContainer">
          <iframe
            src={`https://www.youtube.com/embed/${movie?.videos?.results?.[0]?.key}?autoplay=1&mute=1&controls=1`}
            title="YouTube video player"
            frameBorder="0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

    );
  }

  /* =========================
     3️⃣ 기본 배너 화면
  ========================= */
  else {
    return (
      <header
        className="banner"
        style={{
          backgroundImage: movie.backdrop_path
            ? `url("https://image.tmdb.org/t/p/original/${movie.backdrop_path}")`
            : "none",
          backgroundPosition: "top center",
          backgroundSize: "cover",
        }}
      >
        <div className="banner__contents">
          <h1 className="banner__title">
            {movie.title || movie.name || movie.original_name}
          </h1>

          <div className="banner__buttons">
            <button
              className="banner__button play"
              onClick={() => setIsClicked(true)}
            >
              Play
            </button>
            <button className="banner__button info">
              More Information
            </button>
          </div>

          <p className="banner__description">
            {truncate(movie.overview, 100)}
          </p>
        </div>
      </header>
    );
  }
}
