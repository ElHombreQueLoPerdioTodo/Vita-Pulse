import consultationRoom from '@assets/fondo_de_pantalla_1796097312989.jpg';
import doctorAndPatient from '@assets/3313123_1796097436044.webp';

function Home() {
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
          className="ecg-base"
          d="M166 194 H192 L199 191 L204 194 L210 190 L216 194 L222 194 L229 187 L234 200 L239 179 L244 207 L250 188 L255 194 H267 L273 192 L278 194 H289 L294 190 L299 195 H325"
        />
        <path
          className="ecg-pulse"
          d="M166 194 H192 L199 191 L204 194 L210 190 L216 194 L222 194 L229 187 L234 200 L239 179 L244 207 L250 188 L255 194 H267 L273 192 L278 194 H289 L294 190 L299 195 H325"
        />
      </svg>
      <svg
        className="ecg-layer ecg-mobile"
        viewBox="85 0 314 683"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="ecg-base"
          d="M166 194 H192 L199 191 L204 194 L210 190 L216 194 L222 194 L229 187 L234 200 L239 179 L244 207 L250 188 L255 194 H267 L273 192 L278 194 H289 L294 190 L299 195 H325"
        />
        <path
          className="ecg-pulse"
          d="M166 194 H192 L199 191 L204 194 L210 190 L216 194 L222 194 L229 187 L234 200 L239 179 L244 207 L250 188 L255 194 H267 L273 192 L278 194 H289 L294 190 L299 195 H325"
        />
      </svg>
      <section className="hero-content">
        <h1 className="hero-title" data-testid="text-page-title">
          Mejorando vidas
        </h1>
        <div className="portrait-frame">
          <img
            src={doctorAndPatient}
            alt="Un médico examina a un paciente durante una consulta"
            data-testid="img-doctor-patient"
          />
        </div>
        <p className="hero-caption" data-testid="text-heart-health-caption">
          sobre la salud en el tema del corazon
        </p>
      </section>
    </main>
  );
}

export default Home;
