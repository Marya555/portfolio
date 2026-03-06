import { Github, Instagram } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3 className="footer-logo">✦ mafer ✦</h3>
          <p className="footer-quote">"Sou feita de sonhos e fantasias"</p>
        </div>

        <div className="footer-links">
          <h4>// navegação</h4>
          <a href="#home">início</a>
          <a href="#about">sobre</a>
          <a href="#projects">projetos</a>
          <a href="#contact">contato</a>
        </div>

        <div className="footer-links">
          <h4>// redes</h4>
          <a href="https://github.com/Marya555" target="_blank" rel="noreferrer">
            <Github size={15} /> github
          </a>
          <a href="https://instagram.com/umilidiz" target="_blank" rel="noreferrer">
            <Instagram size={15} /> instagram
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-divider">— ✦ —</div>
        <p>© 2026 · feito com palavras e código · Maria Fernanda Lavagnini</p>
      </div>
    </footer>
  )
}

export default Footer
