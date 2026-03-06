import './Contact.css'

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-bg"></div>

      <div className="contact-header">
        <span className="contact-chapter">— capítulo três —</span>
        <h2 className="contact-title">
          Vamos <span className="contact-highlight">conversar</span>?
        </h2>
        <p className="contact-subtitle">
          toda grande história começa com um olá
        </p>
      </div>

      <div className="contact-container">
        <form className="contact-form">
          <div className="input-group">
            <label>seu nome</label>
            <input type="text" placeholder="Como posso te chamar?" />
          </div>
          <div className="input-group">
            <label>seu email</label>
            <input type="email" placeholder="Para onde te respondo?" />
          </div>
          <div className="input-group">
            <label>mensagem</label>
            <textarea rows="5" placeholder="Conta pra mim..."></textarea>
          </div>
          <button className="contact-btn" type="submit">
            enviar mensagem ✦
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
