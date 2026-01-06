export default function Memories() {
  return (
    <div className="page soft-bg memories-page">
      <h1 className="glow">🌷 Our Beautiful Memories 🌷</h1>

      <p className="memory-text">
        From silly laughs 😂 to emotional moments 💖  
        Every memory with you is priceless ✨
      </p>

      <div className="video-box">
        <video
          src="/birthday.mp4"
          controls
          autoPlay
          loop
          muted
        />
      </div>

      <h2 className="pulse">Forever Us 💕</h2>
    </div>
  );
}
