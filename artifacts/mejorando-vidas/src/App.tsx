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
        <rect className="monitor-screen" x="158" y="130" width="188" height="119" rx="2" />
        <svg
          className="ecg-screen"
          x="158"
          y="130"
          width="188"
          height="119"
          viewBox="158 130 188 119"
          overflow="hidden"
        >
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              from="0 0"
              to="-188 0"
              dur="2.2s"
              repeatCount="indefinite"
            />
            <path
              className="ecg-wave"
              d="M158 194 H176 L182 191 L187 194 H197 L203 188 L208 200 L214 176 L220 211 L226 188 L231 194 H248 L254 191 L259 194 H269 L275 188 L280 200 L286 176 L292 211 L298 188 L303 194 H346 H364 L370 191 L375 194 H385 L391 188 L396 200 L402 176 L408 211 L414 188 L419 194 H436 L442 191 L447 194 H457 L463 188 L468 200 L474 176 L480 211 L486 188 L491 194 H534"
            />
          </g>
        </svg>
      </svg>
      <svg
        className="ecg-layer ecg-mobile"
        viewBox="85 0 314 683"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect className="monitor-screen" x="158" y="130" width="188" height="119" rx="2" />
        <svg
          className="ecg-screen"
          x="158"
          y="130"
          width="188"
          height="119"
          viewBox="158 130 188 119"
          overflow="hidden"
        >
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              from="0 0"
              to="-188 0"
              dur="2.2s"
              repeatCount="indefinite"
            />
            <path
              className="ecg-wave"
              d="M158 194 H176 L182 191 L187 194 H197 L203 188 L208 200 L214 176 L220 211 L226 188 L231 194 H248 L254 191 L259 194 H269 L275 188 L280 200 L286 176 L292 211 L298 188 L303 194 H346 H364 L370 191 L375 194 H385 L391 188 L396 200 L402 176 L408 211 L414 188 L419 194 H436 L442 191 L447 194 H457 L463 188 L468 200 L474 176 L480 211 L486 188 L491 194 H534"
            />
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
