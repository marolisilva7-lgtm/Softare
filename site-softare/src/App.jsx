import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape.jsx';
import Home from './pages/Home';
import ScrollToHash from './components/ScrollToHash'

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Cabecalho />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='*' element={
          <div style={{textAlign:'center', padding:'80px'}}>
            <h2>404 — Página não encontrada</h2>
            <p>A página que você buscou não existe.</p>
          </div>
        } />
      </Routes>
      <Rodape />
    </BrowserRouter>
  )
}

export default App