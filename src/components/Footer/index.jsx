// Rodapé compartilhado pelas páginas
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">
            <span>✳</span>
            <div>
              <h2>VERDE</h2>
              <small>SMART CAMPUS</small>
            </div>
          </div>

          <p>
            Tecnologia e sustentabilidade trabalhando juntas
            por um campus mais inteligente.
          </p>
        </div>

        <div className="footer-info">
          <span className="footer-label">NOSSO PROJETO</span>
          <p>Monitoramento Ambiental</p>
          <p>SENAI Roberto Mange</p>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 VERDE | SMART CAMPUS</span>
        <span>Desenvolvido para um futuro sustentável <b>✳</b></span>
      </div>
    </footer>
  )
}

export default Footer