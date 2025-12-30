import React from "react";
import "./MovieModal.css";
import { useRef } from "react";
import useOnClickOutside from "../../hooks/useOnClickOustide";

const BASE_URL = "https://image.tmdb.org/t/p/w780";

function MovieModal({
  backdrop_path,
  title,
  name,
  overview,
  release_date,
  first_air_date,
  vote_average,
  setModalOpen,
}) {

   const ref= useRef();
   useOnClickOutside(ref,()=>{})

  return (
   
    <div className="modal__overlay" onClick={() => setModalOpen(false)} ref={ref}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__close" onClick={() => setModalOpen(false)}>
          ✕
        </button>

        {backdrop_path && (
          <img
            src={`${BASE_URL}${backdrop_path}`}
            alt={title || name}
            className="modal__image"
          />
        )}

        <h2>{title || name}</h2>
        <p className="modal__info">
          평점: {vote_average} ⭐ | 날짜: {release_date || first_air_date}
        </p>
        <p className="modal__overview">{overview}</p>
      </div>
    </div>
  );
}

export default MovieModal;
