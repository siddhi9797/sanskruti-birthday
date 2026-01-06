import Confetti from "react-confetti";
import { useState } from "react";

export default function Surprise() {
  const [show, setShow] = useState(false);

  return (
    <div className="page">
      {show && <Confetti />}

      <h1 className="glow">🎁 Surprise 🎁</h1>

      <button className="magic-btn" onClick={() => setShow(true)}>
        🎊 Tap Me 🎊
      </button>

      <h2 className="pulse">I Love You Bestie 💖</h2>
    </div>
  );
}
