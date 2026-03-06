import './Hero.css'

const Hero = () => {
  return (
    <section className="hero-container" id="home">
      <div className="hero-bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <div className="blob blob-4"></div>
        <div className="blob blob-5"></div>
      </div>

      <div className="hero-noise"></div>

      <div className="stars">
  {Array.from({ length: 80 }).map((_, i) => (
    <div key={i} className="star" style={{
      width: `${Math.random() * 3 + 1}px`,
      height: `${Math.random() * 3 + 1}px`,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 3 + 2}s`,
      animationDelay: `${Math.random() * 4}s`,
    }} />
  ))}
</div>

      <div className="floating-words">
        <span className="float-word w1">සිහින</span>
        <span className="float-word w2">✦</span>
        <span className="float-word w3">මරියා</span>
        <span className="float-word w4">✧</span>
        <span className="float-word w5">පෙම්වතිය</span>
        <span className="float-word w6">★</span>
        <span className="float-word w7">අහස</span>
        <span className="float-word w8">✦</span>
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow">— bem-vinda ao meu universo —</p>

        <h1 className="hero-title">
          Maria Fernanda
          <br />
          <span className="hero-nickname">Lavagnini</span>
        </h1>

        <div className="hero-alias">✦ Mafer ✦</div>

        <p className="hero-quote">"Sou feita de sonhos e fantasias"</p>

        <div className="hero-tags">
          <span className="tag">escrita criativa</span>
          <span className="tag">narrativa</span>
          <span className="tag">música</span>
          <span className="tag">teatro</span>
          <span className="tag">idiomas</span>
          <span className="tag">literatura</span>
          <span className="tag">fotografia</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="avatar-frame">
          <div className="avatar-ring ring-1"></div>
          <div className="avatar-ring ring-2"></div>
          <div className="avatar-ring ring-3"></div>
          <div className="avatar-circle">
            <img
              src="src/assets/meninamanipulada.jpg"
              alt="Avatar Mafer"
              className="avatar-img"
            />
          </div>
        </div>
      </div>

      <div className="scroll-hint">
        <span>scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}

export default Hero
