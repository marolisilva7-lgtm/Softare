import fundo   from '../assets/fun.png';
function Home (){
  return (

  <div className='tudo'>
       <section className="nos" id="nos">
  <p className="nos-label">Nossa história</p>
  <h1 className="nos-title">Sobre nós</h1>
  <div className="nos-divider"></div>

  <p className="nos-lead">
    A Softare nasceu em 2024 da convicção de que o mercado brasileiro merecia
    software feito com mais cuidado, mais escuta e mais propósito.
  </p>

  <div className="nos-stats">
    <div className="nos-stat">
      <span className="nos-stat-num">6</span>
      <span className="nos-stat-label">Fundadores com experiência em grandes empresas</span>
    </div>
    <div className="nos-stat">
      <span className="nos-stat-num">2024</span>
      <span className="nos-stat-label">Ano de fundação, com ambição global</span>
    </div>
    <div className="nos-stat">
      <span className="nos-stat-num">100%</span>
      <span className="nos-stat-label">Focados em qualidade, ética e proximidade</span>
    </div>
  </div>

  <p className="nos-body">
    Fundada por seis profissionais — duas mulheres e quatro homens — com backgrounds
    em engenharia de software, design de produto e gestão de negócios, a Softare reúne
    experiências acumuladas em grandes empresas do setor.
  </p>
  <p className="nos-body">
    Viemos de trajetórias diferentes, mas chegamos ao mesmo lugar: a convicção de que
    tecnologia bem construída transforma negócios de verdade. Crescemos sem abrir mão
    da qualidade, da ética e da proximidade com quem confia no nosso trabalho.
  </p>
  <p className="nos-body">
    Em pouco tempo, já ajudamos empresas de diferentes setores a lançar produtos digitais,
    modernizar sistemas legados e ganhar escala com confiança. E ainda estamos começando.
  </p>
</section>
 
 
 <section className="mvv" id="mvv">
  <h1>Missão, Visão e Valores</h1>
  <div className="mvv-divider"></div>  {/* adicione essa linha */}
  <p className="mvv-sub">Os pilares que guiam cada decisão da empresa.</p>

      <div className="mvv-grid">
        <div className="mvv-card missao">
          <span className="mvv-num">M</span>
          <h2>Missão</h2>
          <p>
            Desenvolver soluções tecnológicas inovadoras que simplifiquem
            processos, conectem pessoas e impulsionem o crescimento sustentável
            de empresas e indivíduos.
          </p>
        </div>

        <div className="mvv-card visao">
          <span className="mvv-num">V</span>
          <h2>Visão</h2>
          <p>
            Ser reconhecida como uma das principais empresas brasileiras de
            tecnologia, referência em inovação, confiabilidade e impacto
            positivo na transformação digital.
          </p>
        </div>

        <div className="mvv-card valor">
          <span className="mvv-num">V </span>
          <h2>Valores</h2>
          <p>Inovação, excelência, ética, transparência, colaboração, sustentabilidade e foco no cliente.</p>
        </div>
      </div>
    </section>


<section className="serv" id="serv">
  <p className="nos-label">O que fazemos</p>
  <h1 className="serv-title">Serviços</h1>
  <div className="serv-divider"></div>
  <h3 className="section-title">Soluções completas em tecnologia</h3>
  <p className="section-sub">Entregamos desde o levantamento de requisitos até o suporte pós-lançamento, com qualidade e agilidade.</p>
  <div className="cards">
    <div className="card">
      <div className="card-icon">🖥️</div>
      <h3>Desenvolvimento Web</h3>
      <p>Aplicações web modernas com React, Next.js e Node.js. Performance, SEO e acessibilidade como prioridade.</p>
    </div>
    <div className="card">
      <div className="card-icon">📱</div>
      <h3>Apps Mobile</h3>
      <p>Aplicativos nativos e híbridos para iOS e Android, com foco em UX e integração com sistemas existentes.</p>
    </div>
    <div className="card">
      <div className="card-icon">☁️</div>
      <h3>Cloud & DevOps</h3>
      <p>Infraestrutura escalável na AWS, Azure e GCP. CI/CD, containers e monitoramento contínuo.</p>
    </div>
    <div className="card">
      <div className="card-icon">🤖</div>
      <h3>Inteligência Artificial</h3>
      <p>Integração de IA generativa, automação de processos e análise preditiva para decisões mais inteligentes.</p>
    </div>
    <div className="card">
      <div className="card-icon">🔗</div>
      <h3>Integrações & APIs</h3>
      <p>Conectamos sistemas legados e modernos via APIs REST e GraphQL, eliminando silos de informação.</p>
    </div>
    <div className="card">
      <div className="card-icon">🛡️</div>
      <h3>Segurança & Compliance</h3>
      <p>Auditorias de segurança, LGPD, testes de penetração e boas práticas de desenvolvimento seguro.</p>
    </div>
  </div>
</section>

     <section className="contat" id="contat">
  <p className="nos-label">Contato</p>
  <h1>Entre em contato!</h1>
  <form onSubmit={(e) => {
    e.preventDefault();
    const tel = e.target.tel.value;
    const email = e.target.email.value;
    const msg = e.target.msg.value;
    
    const texto = `Olá! Vim pelo site da Softare.%0A%0ATelefone: ${tel}%0AE-mail: ${email}%0AMensagem: ${msg}`;
    const numero = "5511951172080"; // ← COLOQUE SEU NÚMERO AQUI
    
    window.open(`https://wa.me/${numero}?text=${texto}`, '_blank');
  }}>
    <label htmlFor="tel">Telefone</label>
    <input type="number" name="tel" placeholder="Digite seu telefone" required />
    
    <label htmlFor="email">E-mail</label>
    <input type="email" name="email" placeholder="Digite seu e-mail" required />
    
    <label htmlFor="msg">Mensagem</label>
    <textarea id="msg" name="msg" placeholder="Sua mensagem" required></textarea>

    <button type="submit">Enviar</button>
  </form>
</section>
      
  </div>
  
  )
}

export default Home;