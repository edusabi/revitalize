import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const instagram = "https://www.instagram.com/revitalizeclinicalcenter/";
const mapa =
  "https://www.google.com/maps/search/?api=1&query=R.+Raul+Paranhos,+139,+Divin%C3%B3polis,+Caruaru+-+PE,+55014-220";

const profissionais = [
  {
    nome: "Bianka Gabriella Pastor",
    especialidade: "Psicóloga",
    foto: "/assets/bianka.webp",
  },
  {
    nome: "Rosiana Noé",
    especialidade: "Neuropsicopedagoga",
    foto: "/assets/rosiana.webp",
  },
  {
    nome: "Laura Rodrigues",
    especialidade: "Psicóloga · Psicoterapia",
    foto: "/assets/laura.webp",
  },
  {
    nome: "Rayana Laurentino",
    especialidade: "Psicóloga",
    foto: "/assets/rayana.webp",
  },
];

const diferenciais = [
  {
    numero: "01",
    titulo: "Salas prontas",
    texto: "Consultórios preparados para você chegar e começar o atendimento.",
  },
  {
    numero: "02",
    titulo: "Ambiente acolhedor",
    texto: "Conforto e tranquilidade para profissionais e pacientes.",
  },
  {
    numero: "03",
    titulo: "Localização prática",
    texto: "Fácil acesso em uma região estratégica de Caruaru.",
  },
];

function App() {
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 750, once: true, offset: 70 });
  }, []);

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <a href="#inicio" className="logo">
            <img src="/assets/revitalize-logo.webp" alt="Logo Revitalize" />
            <span>
              <strong>Revitalize</strong>
              <small>Clinical Center</small>
            </span>
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuAberto(!menuAberto)}
            aria-label="Abrir menu"
          >
            {menuAberto ? "✕" : "☰"}
          </button>

          <nav className={menuAberto ? "nav aberto" : "nav"}>
            <a href="#espaco" onClick={() => setMenuAberto(false)}>O espaço</a>
            <a href="#profissionais" onClick={() => setMenuAberto(false)}>Profissionais</a>
            <a href="#localizacao" onClick={() => setMenuAberto(false)}>Localização</a>
            <a className="nav-button" href={instagram} target="_blank" rel="noreferrer">
              Reservar sala ↗
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="container hero-content">
            <div className="hero-text" data-aos="fade-right">
              <span className="tag">Consultórios em Caruaru</span>
              <h1>
                Um espaço feito para <em>acolher.</em>
              </h1>
              <p>
                Salas prontas para atendimento em um ambiente moderno,
                profissional e acolhedor.
              </p>

              <div className="hero-buttons">
                <a className="button primary" href={instagram} target="_blank" rel="noreferrer">
                  Reserve sua sala ↗
                </a>
                <a className="button outline" href="#espaco">
                  Conheça o espaço ↓
                </a>
              </div>
            </div>

            <div className="hero-image-box" data-aos="fade-left">
              <img
                src="/assets/clinic-hero.png"
                alt="Consultório moderno e acolhedor"
              />
              <div className="image-detail">
                <span className="online" /> Salas disponíveis
              </div>
            </div>
          </div>
        </section>

        <section className="about section" id="espaco">
          <div className="container about-grid">
            <div data-aos="fade-up">
              <span className="section-tag">Revitalize Clinical Center</span>
              <h2>Seu trabalho merece um espaço à altura.</h2>
            </div>

            <div className="about-text" data-aos="fade-up" data-aos-delay="100">
              <p>
                Um hub profissional onde você encontra praticidade para atender
                e seus pacientes encontram conforto desde a chegada.
              </p>
              <p>
                Cada detalhe foi pensado para transmitir cuidado, organização e
                confiança em todos os atendimentos.
              </p>
              <a href={instagram} target="_blank" rel="noreferrer">
                Falar com a Revitalize ↗
              </a>
            </div>
          </div>

          <div className="container cards">
            {diferenciais.map((item, index) => (
              <article key={item.numero} data-aos="fade-up" data-aos-delay={index * 80}>
                <span>{item.numero}</span>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="team section" id="profissionais">
          <div className="container">
            <div className="section-title" data-aos="fade-up">
              <span className="section-tag">Nossos profissionais</span>
              <h2>Quem transforma cuidado em presença.</h2>
            </div>

            <div className="team-grid">
              {profissionais.map((profissional, index) => (
                <article
                  className="professional"
                  key={profissional.nome}
                  data-aos="fade-up"
                  data-aos-delay={index * 70}
                >
                  <div className="professional-image">
                    <img src={profissional.foto} alt={profissional.nome} />
                    <span>0{index + 1}</span>
                  </div>
                  <small>{profissional.especialidade}</small>
                  <h3>{profissional.nome}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="phrase">
          <div className="container" data-aos="zoom-in">
            <p>“Um espaço que cuida de quem cuida.”</p>
            <span>Revitalize Clinical Center</span>
          </div>
        </section>

        <section className="location section" id="localizacao">
          <div className="container location-grid">
            <div data-aos="fade-right">
              <span className="section-tag">Onde estamos</span>
              <h2>Perto de quem precisa de você.</h2>
              <p>
                R. Raul Paranhos, 139<br />
                Divinópolis, Caruaru — PE<br />
                CEP 55014-220
              </p>
              <a className="button primary" href={mapa} target="_blank" rel="noreferrer">
                Ver rota no mapa ↗
              </a>
            </div>

            <div className="map" data-aos="fade-left">
              <iframe
                title="Localização da Revitalize Clinical Center"
                src="https://www.google.com/maps?q=R.%20Raul%20Paranhos%2C%20139%2C%20Caruaru%20PE&output=embed"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container cta-content" data-aos="fade-up">
            <h2>Pronto para atender em um espaço que valoriza você?</h2>
            <a className="button light" href={instagram} target="_blank" rel="noreferrer">
              Reservar pelo Instagram ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-content">
          <span>© 2026 Revitalize Clinical Center</span>
          <a href={instagram} target="_blank" rel="noreferrer">
            @revitalizeclinicalcenter
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
