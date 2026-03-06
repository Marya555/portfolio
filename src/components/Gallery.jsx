import './Gallery.css'

const Gallery = () => {
  const projetos = [
    {
      id: 1,
      emoji: "📚",
      nome: "Cara ou Coroa",
      tipo: "projeto literário",
      desc: "Um livro em desenvolvimento — uma narrativa sobre escolhas, destino e os caminhos que tomamos sem perceber. Uma história feita de sonhos e palavras.",
      tags: ["escrita criativa", "narrativa", "ficção"],
      cor: "pink",
    },
    {
      id: 2,
      emoji: "⚖️",
      nome: "Calculadora de IMC",
      tipo: "projeto escolar — React",
      desc: "Aplicação web que calcula o IMC com base em altura e peso, gerando a classificação de forma visual e intuitiva.",
      tags: ["React", "JavaScript", "CSS"],
      cor: "purple",
    },
    {
      id: 3,
      emoji: "🎓",
      nome: "TCC Dev",
      tipo: "projeto escolar — conclusão de curso",
      desc: "Projeto de conclusão do Curso Técnico DEV desenvolvido no SESI Bariri. Um trabalho completo construído em equipe.",
      tags: ["C#", "HTML", "CSS", "React"],
      cor: "blue",
    },
    {
      id: 4,
      emoji: "🛒",
      nome: "E-Commerce",
      tipo: "projeto escolar — C#",
      desc: "Plataforma completa de e-commerce com sistema de login, autenticação de usuários e gerenciamento de produtos.",
      tags: ["C#", "React", "SQL"],
      cor: "green",
    },
  ]

  return (
    <section className="gallery-section" id="projects">
      <div className="gallery-bg"></div>

      <div className="gallery-header">
        <span className="gallery-chapter">— capítulo dois —</span>
        <h2 className="gallery-title">
          Meus <span className="gallery-highlight">projetos</span>
        </h2>
        <p className="gallery-subtitle">
          um pouco do que já criei — entre letras e linhas de código
        </p>
      </div>

      <div className="gallery-grid">
        {projetos.map((proj) => (
          <div key={proj.id} className={`proj-card card-${proj.cor}`}>
            <div className="card-top">
              <span className="card-emoji">{proj.emoji}</span>
              <span className="card-tipo">{proj.tipo}</span>
            </div>
            <h3 className="card-nome">{proj.nome}</h3>
            <p className="card-desc">{proj.desc}</p>
            <div className="card-tags">
              {proj.tags.map((tag) => (
                <span key={tag} className="card-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Gallery
