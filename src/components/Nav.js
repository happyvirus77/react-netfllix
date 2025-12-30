import netfllixLogo from "../img/netfllixLogo.png";
import profileImg from "../img/profileImg.jpg";
import "./Nav.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ 추가

export default function Nav() {
  const [show, setShow] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate(); // ✅ 훅은 navigate 변수에 담아 사용

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);

    // ✅ 입력값이 있을 때만 이동(선택사항: 불필요한 라우팅 방지)
    navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <nav className={`nav ${show ? "nav__black" : ""}`}>
      <img
        alt="Netflix logo"
        src={netfllixLogo}
        className="nav__logo"
        onClick={() => navigate("/")} // ✅ 새로고침 대신 라우팅 권장
      />

      <input
        value={searchValue}
        onChange={handleChange}
        className="nav__input"
        type="text"
        placeholder="영화를 검색해주세요"
      />

      <img alt="User logged" src={profileImg} className="nav__avatar" />
    </nav>
  );
}
