import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import "./SearchPage.css";
import { useDebounce } from "../../hooks/useDebounce";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function SearchPage() {
  const navigate = useNavigate(); // ✅ 이제 정상
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const searchTerm = query.get("q") || "";

  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (!debouncedSearchTerm.trim()) {
      setSearchResults([]);
      return;
    }
    fetchSearchMovie(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  const fetchSearchMovie = async (term) => {
    try {
      const request = await axios.get(
        `/search/multi?include_adult=false&query=${encodeURIComponent(term)}`
      );
      setSearchResults(request.data?.results || []);
    } catch (err) {
      console.error("검색 API 에러:", err);
      setSearchResults([]);
    }
  };

  const renderSearchResults = () => {
    if (!searchTerm.trim()) {
      return (
        <section className="no-results">
          <div className="no-results__text">
            <p>검색어를 입력해주세요.</p>
          </div>
        </section>
      );
    }

    if (searchTerm !== debouncedSearchTerm) {
      return (
        <section className="no-results">
          <div className="no-results__text">
            <p>검색 중...</p>
          </div>
        </section>
      );
    }

    const filtered = searchResults.filter(
      (item) => item.media_type !== "person" && item.backdrop_path
    );

    if (filtered.length === 0) {
      return (
        <section className="no-results">
          <div className="no-results__text">
            <p>찾고자 하는 검색어 "{searchTerm}"에 맞는 영화가 없습니다.</p>
          </div>
        </section>
      );
    }

    return (
      <section className="search-container">
        {filtered.map((movie) => {
          const movieImageUrl = `${IMAGE_BASE_URL}${movie.backdrop_path}`;

          return (
            <div
              key={`${movie.media_type}-${movie.id}`}
              className="movie__column-poster"
              onClick={() => navigate(`/${movie.id}`)} // ✅ 상세 페이지 이동
            >
              <img
                src={movieImageUrl}
                alt={movie.title || movie.name || "movie"}
                className="movie__poster"
                loading="lazy"
              />
            </div>
          );
        })}
      </section>
    );
  };

  return renderSearchResults();
}
