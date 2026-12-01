import consultationRoom from '@assets/fondo_de_pantalla_1796097312989.jpg';
import doctorAndPatient from '@assets/3313123_1796097436044.webp';

function Home() {
  return (
    <main className="health-page" aria-label="Mejor salud">
      <img
        className="scene-image"
        src={consultationRoom}
        alt=""
        aria-hidden="true"
      />
      <div className="scene-tint" aria-hidden="true" />
      <svg
        className="ecg-layer ecg-desktop"
        viewBox="0 0 1024 683"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          className="monitor-screen"
          d="M158 130 L340 139 L340 249 L158 249 Z"
        />
        <svg
          className="ecg-screen"
          x="158"
          y="130"
          width="182"
          height="119"
          viewBox="0 0 182 119"
          overflow="hidden"
        >
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              from="0 0"
              to="-188 -4"
              dur="2.2s"
              repeatCount="indefinite"
            />
            <g transform="skewY(1.2)">
              <path
                className="ecg-wave"
                d="M0 60 H18 L24 57 L29 60 H39 L45 54 L50 66 L56 42 L62 77 L68 54 L73 60 H90 L96 57 L101 60 H111 L117 54 L122 66 L128 42 L134 77 L140 54 L145 60 H188 H206 L212 57 L217 60 H227 L233 54 L238 66 L244 42 L250 77 L256 54 L261 60 H278 L284 57 L289 60 H299 L305 54 L310 66 L316 42 L322 77 L328 54 L333 60 H376"
              />
            </g>
          </g>
        </svg>
      </svg>
      <svg
        className="ecg-layer ecg-mobile"
        viewBox="85 0 314 683"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="monitor-screen"
          d="M158 130 L340 139 L340 249 L158 249 Z"
        />
        <svg
          className="ecg-screen"
          x="158"
          y="130"
          width="182"
          height="119"
          viewBox="0 0 182 119"
          overflow="hidden"
        >
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              from="0 0"
              to="-188 -4"
              dur="2.2s"
              repeatCount="indefinite"
            />
            <g transform="skewY(1.2)">
              <path
                className="ecg-wave"
                d="M0 60 H18 L24 57 L29 60 H39 L45 54 L50 66 L56 42 L62 77 L68 54 L73 60 H90 L96 57 L101 60 H111 L117 54 L122 66 L128 42 L134 77 L140 54 L145 60 H188 H206 L212 57 L217 60 H227 L233 54 L238 66 L244 42 L250 77 L256 54 L261 60 H278 L284 57 L289 60 H299 L305 54 L310 66 L316 42 L322 77 L328 54 L333 60 H376"
              />
            </g>
          </g>
        </svg>
      </svg>
      <header className="top-nav">
        <a className="brand-mark" href="#inicio" aria-label="Ir al menú principal">
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <rect x="15" y="4" width="10" height="32" rx="2" />
            <rect x="4" y="15" width="32" height="10" rx="2" />
          </svg>
        </a>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#estado-actual">Estado actual</a>
          <a href="#examen-rapido">Examen rápido</a>
          <a href="#quienes-somos">Quiénes somos</a>
        </nav>
      </header>

      <section className="hero-content" id="inicio">
        <h1 className="hero-title" data-testid="text-page-title">mejor salud</h1>
        <div className="portrait-frame">
          <img
            src={doctorAndPatient}
            alt="Un médico examina a un paciente durante una consulta"
            data-testid="img-doctor-patient"
          />
        </div>
        <p className="hero-caption" data-testid="text-heart-health-caption">
          Prevención y cuidado constante para un corazón fuerte y saludable
        </p>
      </section>

      <div className="topic-sections">
        <section className="topic-panel" id="estado-actual">
          <span className="topic-kicker">Cuidado cardiovascular</span>
          <h2>Estado actual</h2>
          <p>
            La prevención y los controles periódicos con un profesional ayudan
            a cuidar la salud del corazón.
          </p>
        </section>
        <section className="topic-panel" id="examen-rapido">
          <span className="topic-kicker">Orientación</span>
          <h2>Examen rápido</h2>
          <p>
            Una evaluación profesional es la mejor forma de resolver dudas
            sobre tu salud. Esta página no sustituye una consulta médica.
          </p>
        </section>
        <section className="topic-panel" id="quienes-somos">
          <span className="topic-kicker">Mejor salud</span>
          <h2>Quiénes somos</h2>
          <p>
            Un espacio dedicado a compartir un mensaje de prevención y cuidado
            constante para la salud del corazón.
          </p>
        </section>
      </div>
    </main>
  );
}

export default Home;
