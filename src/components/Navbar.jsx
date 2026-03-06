import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">✦ mafer ✦</div>
      <ul className="nav-links">
        <li><a href="#home">início</a></li>
        <li><a href="#about">sobre</a></li>
        <li><a href="#projects">projetos</a></li>
        <li><a href="#contact">contato</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
