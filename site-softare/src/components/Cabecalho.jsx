import { NavLink } from 'react-router-dom';
import './Cabecalho.css';
import nextare   from '../assets/nextare.png';

function Cabecalho() {
    return (  
        
        <header className='cabecalho'>
            
              <img  className='imag'  src={nextare} alt="Logo Nextare" />

    <nav>
        <a href='/#nos'>Sobre </a>
        <a href='/#mvv'> MVV </a>
        <a href='/#serv'> Serviços </a>
        <a href='/#contat'>Contatar</a>

    </nav>
    </header>
    
    )
}
export default Cabecalho;