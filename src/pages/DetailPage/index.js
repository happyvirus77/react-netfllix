import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../api/axios";
import "./DetailPage.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

export default function DetailPage() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    if (!movieId) return;

    const fetchData = async () => {
      try {
        const request = await axios.get(`/movie/${movieId}`);
        setMovie(request.data);
      } catch (error) {
        console.error("Detail fetch error:", error);
      }
    };

    fetchData();
  }, [movieId]);

  if (!movie) return <div>로딩 중...</div>;

  return (
    <section className="detail-page">
      <img
        src={`${IMAGE_BASE_URL}${movie.backdrop_path}`}
        alt={movie.title}
      />
    </section>
  );
}
