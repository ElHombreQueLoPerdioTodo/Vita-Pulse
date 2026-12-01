import consultationRoom from '@assets/fondo_de_pantalla_1796097312989.jpg';
import doctorAndPatient from '@assets/3313123_1796097436044.webp';
import missionLab from '@assets/generated_images/mejorando-mision-lab.webp';
import memberOne from '@assets/generated_images/mejorando-integrante-1.webp';
import memberTwo from '@assets/generated_images/mejorando-integrante-2.webp';
import memberThree from '@assets/generated_images/mejorando-integrante-3.webp';
import memberFour from '@assets/generated_images/mejorando-integrante-4.webp';
import { Activity, HeartPulse, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

const team = [
  {
    image: memberOne,
    role: 'Bioseñales',
    degree: 'Ingeniería Mecatrónica',
    institution: 'Universidad Ricardo Palma · URP',
  },
  {
    image: memberTwo,
    role: 'Hardware',
    degree: 'Ingeniería Mecatrónica',
    institution: 'Universidad Ricardo Palma · URP',
  },
  {
    image: memberFour,
    role: 'Algoritmos',
    degree: 'Ingeniería Mecatrónica',
    institution: 'Universidad Ricardo Palma · URP',
  },
  {
    image: memberThree,
    role: 'Plataforma web y ciberseguridad',
    degree: 'Ingeniería de Sistemas',
    institution: 'Universidad de San Martín de Porres · USMP',
  },
];

function Home() {
  const [names, setNames] = useState<string[]>(() => {
    const defaults = ['Integrante 1', 'Integrante 2', 'Integrante 3', 'Integrante 4'];
    try {
      const saved = window.localStorage.getItem('mejorando-vidas-team-names');
      if (!saved) return defaults;
      const parsed: unknown = JSON.parse(saved);
      return Array.isArray(parsed)
        ? defaults.map((name, index) =>
            typeof parsed[index] === 'string' && parsed[index].trim()
              ? parsed[index]
              : name,
          )
        : defaults;
    } catch {
      return defaults;
    }
  });

  const updateName = (index: number, value: string) => {
    const next = names.map((name, itemIndex) => itemIndex === index ? value : name);
    setNames(next);
    try {
      window.localStorage.setItem('mejorando-vidas-team-names', JSON.stringify(next));
    } catch {
      // Names remain editable for this session if local storage is unavailable.
    }
  };

  return (
      <main className="health-page" aria-label="Mejorando vidas">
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
        className="ecg-layer ecg-mobile ecg-mobile-tall"
        viewBox="92 0 314 683"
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
      <svg
        className="ecg-layer ecg-mobile ecg-mobile-916"
        viewBox="83 0 384 683"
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
          <a href="#estado-actual">Salud cardiovascular</a>
          <a href="#examen-rapido">Evaluación preventiva</a>
          <a href="#nuestra-mision">Nuestra misión</a>
        </nav>
      </header>

      <section className="hero-content" id="inicio">
        <h1 className="hero-title" data-testid="text-page-title">
          Me<span className="hero-title-j">j</span>orando vidas
        </h1>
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
      </div>
      <section className="mission-area" id="nuestra-mision">
        <div className="mission-overview">
          <div className="mission-copy">
            <span className="mission-kicker">Proyecto universitario · Salud cardiovascular</span>
            <h2>Nuestra Misión</h2>
            <p className="mission-description">
              Como proyecto estudiantil, nos proponemos contribuir a reducir las
              muertes por emergencias cardíacas que no se detectan a tiempo,
              democratizar el acceso a electrocardiogramas limpios mediante
              filtrado de Fourier y proteger la privacidad de cada paciente con
              ciberseguridad clínica. Son metas que guían nuestro desarrollo,
              no resultados clínicos comprobados.
            </p>
            <div className="mission-pillars" aria-label="Ejes del proyecto">
              <div className="mission-pillar">
                <span className="pillar-icon"><HeartPulse size={19} strokeWidth={1.8} /></span>
                <span>Detección temprana</span>
              </div>
              <div className="mission-pillar">
                <span className="pillar-icon"><Activity size={19} strokeWidth={1.8} /></span>
                <span>Señal médica limpia</span>
              </div>
              <div className="mission-pillar">
                <span className="pillar-icon"><ShieldCheck size={19} strokeWidth={1.8} /></span>
                <span>Datos blindados</span>
              </div>
            </div>
          </div>
          <figure className="mission-visual">
            <img src={missionLab} alt="Equipo de electrocardiografía en un laboratorio clínico moderno" />
            <figcaption>
              <span className="visual-pulse" aria-hidden="true" />
              Tecnología con enfoque preventivo
            </figcaption>
          </figure>
        </div>

        <div className="team-heading">
          <div>
            <span className="mission-kicker">Personas detrás del proyecto</span>
            <h3>Un equipo, distintas especialidades</h3>
          </div>
          <p>Perfiles y fotografías ilustrativos; los nombres se pueden editar.</p>
        </div>
        <div className="team-grid">
          {team.map((member, index) => (
            <article className="team-card" key={member.role}>
              <div className="team-photo-wrap">
                <img
                  className="team-photo"
                  src={member.image}
                  alt={`Retrato ilustrativo genérico para ${names[index] || `Integrante ${index + 1}`}`}
                />
              </div>
              <label className="team-name-label" htmlFor={`team-name-${index}`}>
                Nombre editable
              </label>
              <input
                id={`team-name-${index}`}
                className="team-name-input"
                type="text"
                value={names[index]}
                maxLength={48}
                aria-label={`Nombre editable de Integrante ${index + 1}`}
                data-testid={`input-team-name-${index + 1}`}
                onChange={(event) => updateName(index, event.target.value)}
              />
              <span className="team-role">{member.role}</span>
              <p className="team-degree">{member.degree}</p>
              <p className="team-institution">{member.institution}</p>
            </article>
          ))}
        </div>
        <p className="illustrative-note">
          Las imágenes son retratos generados con fines ilustrativos y no representan a integrantes reales.
        </p>
      </section>
    </main>
  );
}

export default Home;
