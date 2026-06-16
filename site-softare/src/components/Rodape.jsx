import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaWhatsapp, FaYoutube } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import './Rodape.css'
import { Link } from 'react-router-dom' // ← adicione isso

function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape-grid">

        <div className="coluna-brand">
          <h2 className="brand-nome">Softare</h2>
          <p className="brand-slogan">Aqui fica o nosso slogan</p>
          <p className="cnpj">CNPJ: 12.345.678/0001-99</p>
          <div className="social-row">
            <a className="social-icon" href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a className="social-icon" href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a className="social-icon" href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        <div className="coluna-nav">
          <p className="col-titulo">Navegação</p>
          <ul className="nav-lista">
            <li><Link to="/#nos">Sobre nós</Link></li>
            <li><Link to="/#mvv">MVV</Link></li>
            <li><Link to="/#serv">Serviços</Link></li>
            <li><Link to="/#contat">Contate-nos</Link></li>
          </ul>
        </div>

        <div className="coluna-contato">
          <p className="col-titulo">Contato</p>
          <ul className="contato-lista">
            <li><MdEmail /><a href="mailto:contato@nexcode.com.br">contato@nexcode.com.br</a></li>
            <li><FaWhatsapp /><a href="https://wa.me/5511997551542" target="_blank" rel="noopener noreferrer">(11) 99755-1542</a></li>
            <li><FaMapMarkerAlt /><a href="https://www.google.com/maps/place/ETEC+Prof%C2%B0+Basilides+de+Godoy/@-23.5208137,-46.7303614,17z/data=!3m1!4b1!4m6!3m5!1s0x94cef8c1d371ec31:0x671c9325c275132e!8m2!3d-23.5208186!4d-46.7277865!16s%2Fg%2F121tt059?entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D">Av. Paulista, 1000, 12º andar — SP</a></li>
            <li><FaInstagram /><a href="https://instagram.com/softare" target="_blank" rel="noopener noreferrer">@softare.instagram</a></li>
          </ul>
        </div>

      </div>

      <div className="rodape-bottom">
        <span>© Softare 2026. Todos os direitos reservados.</span>
      </div>
    </footer>
  )
}

export default Rodape