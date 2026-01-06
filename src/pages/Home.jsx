import { useNavigate } from "react-router-dom";
import TypingText from "../components/TypingText";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1 className="title glow">🎉 Happy Birthday Bestie 🎉</h1>

      <TypingText
        text="You are my happiness, my safe place & my forever 💕"
        speed={70}
      />

      <div className="card-container">
        <div className="card float" onClick={() => navigate("/wishes")}>
          💌
          <p>Wishes</p>
        </div>

        <div className="card float delay1" onClick={() => navigate("/gallery")}>
          📸
          <p>Gallery</p>
        </div>

        <div className="card float delay2" onClick={() => navigate("/memories")}>
          🥰
          <p>Memories</p>
        </div>

        <div className="card float delay3" onClick={() => navigate("/surprise")}>
          🎁
          <p>Surprise</p>
        </div>
      </div>
    </div>
  );
}
