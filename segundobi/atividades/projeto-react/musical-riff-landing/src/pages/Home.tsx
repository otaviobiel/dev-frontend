import Header from "../components/Header";
import Button from "../components/Button";
import Card from "../components/Card";
import TestimonialCard from "../components/TestimonialCard";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const features = [
  { icon: "♫", eyebrow: "01 / CRIAÇÃO", title: "Identidade sonora", description: "Encontre uma linguagem musical que traduza a personalidade da sua ideia e faça ela ser reconhecida." },
  { icon: "◈", eyebrow: "02 / PRODUÇÃO", title: "Produção musical", description: "Da primeira referência à versão final, organize cada detalhe para chegar ao som que você imaginou." },
  { icon: "✳", eyebrow: "03 / CONEXÃO", title: "Experiências criativas", description: "Conecte música, tecnologia e criatividade em experiências que aproximam pessoas e histórias." },
];

const testimonials = [
  { name: "Marina Costa", role: "Artista independente", text: "Consegui organizar minhas ideias e encontrar uma direção para o projeto. O processo foi leve e muito criativo.", avatar: "MC", stars: 5 },
  { name: "Lucas Mendes", role: "Criador de conteúdo", text: "A atenção aos detalhes fez toda a diferença. O resultado ficou com a identidade que eu estava procurando.", avatar: "LM", stars: 5 },
  { name: "Ana Ribeiro", role: "Projeto autoral", text: "Uma experiência colaborativa, clara e cheia de boas ideias. Recomendo para quem quer tirar um projeto do papel.", avatar: "AR", stars: 4 },
];

const plans = [
  { name: "Essencial", description: "Para começar a explorar sua ideia.", price: "Sob consulta", features: ["Conversa inicial", "Direcionamento criativo", "Plano de próximos passos"], premium: false },
  { name: "Completo", description: "Para desenvolver seu projeto com mais profundidade.", price: "Sob consulta", features: ["Tudo do Essencial", "Acompanhamento do processo", "Entrega personalizada", "Suporte durante o projeto"], premium: true },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="hero" className="hero-section">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="container hero-content">
            <span className="hero-kicker"><span /> CRIATIVIDADE EM OUTRA FREQUÊNCIA</span>
            <h1>Sua ideia merece<br /><span>um som único.</span></h1>
            <p>Musical Riff conecta música, tecnologia e criatividade para transformar boas ideias em experiências que ficam na memória.</p>
            <div className="hero-actions">
              <a href="#contact"><Button text="Comece seu projeto" /></a>
              <a href="#solution"><Button text="Conheça as soluções" secondary /></a>
            </div>
            <div className="hero-footnote"><span className="sound-bars"><i /><i /><i /><i /><i /></span> CRIE. EXPERIMENTE. CONECTE.</div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="record"><div className="record-center">♫</div></div>
            <div className="floating-note note-a">♪</div><div className="floating-note note-b">♫</div>
          </div>
        </section>

        <section id="solution" className="container solutions-section">
          <header className="section-heading">
            <span className="section-kicker">O QUE FAZEMOS</span>
            <h2>Ideias que encontram <span>seu ritmo.</span></h2>
            <p>Uma abordagem criativa para dar forma, som e direção a projetos que querem ir além do comum.</p>
          </header>
          <div className="feature-grid">
            {features.map((feature) => <Card key={feature.title} {...feature} />)}
          </div>
        </section>

        <section id="about" className="manifesto-section">
          <div className="container manifesto-content">
            <span className="section-kicker">NOSSA ESSÊNCIA</span>
            <h2>Não é só sobre música.<br /><span>É sobre o que ela faz sentir.</span></h2>
            <p>Acreditamos que toda boa ideia tem uma frequência própria. Nosso papel é ajudar você a encontrar essa frequência e construir algo autêntico a partir dela.</p>
            <a href="#contact" className="text-link">Vamos criar juntos <span>↗</span></a>
          </div>
        </section>

        <section id="testimonials" className="container testimonials-section">
          <header className="section-heading">
            <span className="section-kicker">QUEM JÁ CRIOU COM A GENTE</span>
            <h2>Boas ideias merecem <span>ser compartilhadas.</span></h2>
            <p>Veja o que pessoas criativas dizem sobre transformar planos em projetos reais.</p>
          </header>
          <div className="testimonial-grid">
            {testimonials.map((item) => <TestimonialCard key={item.name} {...item} />)}
          </div>
        </section>

        <section id="pricing" className="container pricing-section">
          <header className="section-heading">
            <span className="section-kicker">FORMATOS DE TRABALHO</span>
            <h2>Um ponto de partida <span>para cada ideia.</span></h2>
            <p>As necessidades de cada projeto são diferentes. Escolha um formato inicial e vamos conversar sobre o melhor caminho.</p>
          </header>
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={`pricing-card ${plan.premium ? "premium" : ""}`} key={plan.name}>
                {plan.premium && <span className="plan-badge">MAIS COMPLETO</span>}
                <div className="plan-info"><h3>{plan.name}</h3><p>{plan.description}</p></div>
                <h2>{plan.price}</h2>
                <a href="#contact"><Button text="Conversar sobre este plano" secondary={!plan.premium} /></a>
                <span className="plan-divider" />
                <ul>{plan.features.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
