const footerLinks = [
  ["Início", "#hero"],
  ["Soluções", "#solution"],
  ["Depoimentos", "#testimonials"],
  ["Planos", "#pricing"],
  ["Contato", "#contact"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="brand footer-logo" href="#hero"><span className="brand-mark">♫</span><span>Musical<span className="brand-accent">Riff</span></span></a>
          <p>Ideias ganham vida quando encontram seu ritmo.</p>
        </div>
        <div className="footer-navigation">
          <h3>Explore</h3>
          <ul>{footerLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </div>
        <div className="footer-social">
          <h3>Conecte-se</h3>
          <a href="mailto:sandro.ramos@prof.unipar.br">E-mail</a>
          <a href="#contact">Envie uma mensagem</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Musical Riff. Todos os direitos reservados.</span>
        <a href="#hero">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
