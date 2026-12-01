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
