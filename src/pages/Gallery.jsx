export default function Gallery() {
  return (
    <div className="page gallery-page">
      <h1 className="glow">📸 Our Endless Memories 💕</h1>

      <div className="scroll-gallery">
        {/* COLUMN 1 - TOP TO BOTTOM */}
        <div className="column scroll-down">
          <img src="/images/img1.jpg" />
          <img src="/images/img2.jpg" />
          <img src="/images/img4.jpg" />
          <img src="/images/img8.jpg" />
        </div>

        {/* COLUMN 2 - BOTTOM TO TOP */}
        <div className="column scroll-up">
          <img src="/images/img13.jpg" />
          <img src="/images/img14.jpg" />
          <img src="/images/img21.jpg" />
          <img src="/images/img16.jpg" />
        </div>

        {/* COLUMN 3 - TOP TO BOTTOM */}
        <div className="column scroll-down">
          <img src="/images/img18.jpg" />
          <img src="/images/img19.jpg" />
          <img src="/images/img20.jpg" />
          <img src="/images/img17.jpg" />
        </div>
      </div>
    </div>
  );
}
