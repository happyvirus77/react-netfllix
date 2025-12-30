import { useEffect, useState, useRef } from "react";
import axios from "../api/axios";
import "./Row.css";
import MovieModal from "./MovieModal";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Mousewheel } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const BASE_URL = "https://image.tmdb.org/t/p/";

export default function Row({ title, fetchUrl, isLargeRow = false, id }) {
  const [movies, setMovies] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [movieSelected, setMovieSelected] = useState(null);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        const request = await axios.get(fetchUrl);
        setMovies(request.data?.results || []);
      } catch (error) {
        console.error("Row fetch error:", error);
        setMovies([]);
      }
    };

    fetchMovieData();
  }, [fetchUrl]);

  // ✅ 버튼 ref가 준비된 뒤 navigation을 강제로 다시 연결
  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    if (!prevRef.current || !nextRef.current) return;

    swiper.params.navigation.prevEl = prevRef.current;
    swiper.params.navigation.nextEl = nextRef.current;

    // navigation 모듈 재초기화
    swiper.navigation.destroy();
    swiper.navigation.init();
    swiper.navigation.update();
  }, [movies]); // movies가 세팅된 후(렌더링 후) ref가 안정적으로 잡힘

  const handleClick = (movie) => {
    setMovieSelected(movie);
    setModalOpen(true);
  };

  return (
    <section className="section row">
      <h2>{title}</h2>

      <div className="slider">
        <button
          type="button"
          className="slider__arrow slider__arrow-left"
          ref={prevRef}
          aria-label="Scroll left"
        >
          <span className="arrow">{"<"}</span>
        </button>

        <div id={id} className="row__posters">
          <Swiper
            modules={[Navigation, Mousewheel]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            grabCursor={true}
            speed={450}
            spaceBetween={16}
            slidesPerView={3}
            slidesPerGroup={3}
            mousewheel={{ forceToAxis: true }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            breakpoints={{
              0: { slidesPerView: 1, slidesPerGroup: 1 },
              768: { slidesPerView: 2, slidesPerGroup: 2 },
              1024: { slidesPerView: 3, slidesPerGroup: 3 },
            }}
          >
            {movies.map((movie) => {
              const imagePath = isLargeRow ? movie.poster_path : movie.backdrop_path;
              if (!imagePath) return null;

              const size = isLargeRow ? "w342" : "w500";

              return (
                <SwiperSlide key={movie.id}>
                  <img
                    className={`row__poster ${isLargeRow ? "row__posterLarge" : ""}`}
                    src={`${BASE_URL}${size}${imagePath}`}
                    alt={movie.title || movie.name || "movie poster"}
                    loading="lazy"
                    draggable={false}
                    onClick={() => handleClick(movie)}
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        <button
          type="button"
          className="slider__arrow slider__arrow-right"
          ref={nextRef}
          aria-label="Scroll right"
        >
          <span className="arrow">{">"}</span>
        </button>
      </div>

      {modalOpen && movieSelected && (
        <MovieModal {...movieSelected} setModalOpen={setModalOpen} />
      )}
    </section>
  );
}
