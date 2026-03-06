import './About.css'

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-bg-texture"></div>

      <div className="about-header">
        <span className="about-chapter">— capítulo um —</span>
        <h2 className="about-title">
          Sobre <span className="about-highlight">mim</span>
        </h2>
      </div>

      <div className="about-body">
        <div className="about-left">
          <div className="about-card-main">
            <div className="about-ornament">✦</div>
            <p className="about-text">
              Olá! Sou <strong>Maria Fernanda</strong>, mas pode me chamar de <strong>Mafer</strong>.
              Sou apaixonada por linguagens em todas as formas — palavras escritas,
              faladas, cantadas ou encenadas.
            </p>
            <p className="about-text">
              Vivo entre livros e melodias. Estudo idiomas, escrevo histórias
              e desenvolvo ideias que nascem de sonhos. A fotografia é minha forma
              de capturar o mundo imaginário que vejo no real.
            </p>
            <p className="about-text">
              Este portfólio é onde meus dois mundos se encontram — a criatividade
              das letras e a lógica do código.
            </p>
            <div className="about-divider">— ✦ —</div>
          </div>
        </div>

        <div className="about-right">
          <div className="skill-card featured-card">
            <div className="skill-icon-wrap icon-pink">📖</div>
            <div className="skill-info">
              <h4>Escrita & Narrativa</h4>
              <p>Escrita criativa, literatura, roteiro e poesia</p>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon-wrap icon-purple">🎭</div>
            <div className="skill-info">
              <h4>Artes Cênicas</h4>
              <p>Teatro, expressão e performance</p>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon-wrap icon-blue">🌍</div>
            <div className="skill-info">
              <h4>Idiomas</h4>
              <p>Apaixonada por línguas e culturas diferentes</p>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon-wrap icon-green">💻</div>
            <div className="skill-info">
              <h4>Tecnologia</h4>
              <p>React, JavaScript, Java — pela escola!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
