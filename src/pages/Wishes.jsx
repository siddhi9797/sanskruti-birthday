export default function Wishes() {
  return (
    <div className="page wishes-page">
      {/* Falling hearts */}
      <div className="hearts">
        <span>💖</span>
        <span>💕</span>
        <span>💗</span>
        <span>💞</span>
        <span>💘</span>
      </div>

      <h1 className="glow">💌 Birthday Wishes For You 💌</h1>

      <div className="wishes-container">
        <div className="wish-card delay1">
          🌸 May your life always be filled with smiles and sunshine
        </div>

        <div className="wish-card delay2">
          🎀 May all your dreams come true, one by one
        </div>

        <div className="wish-card delay3">
          💖 Thank you for being my safe place and happiness
        </div>

        <div className="wish-card delay4">
          🌈 No matter what, I’m always by your side
        </div>

        <div className="wish-card delay5">
          💫 You make my world more beautiful just by being in it
        </div>
      </div>
    </div>
  );
}
