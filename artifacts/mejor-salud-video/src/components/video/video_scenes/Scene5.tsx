import { motion } from 'framer-motion';
import portraitOne from '@assets/generated_images/mejorando-integrante-1.webp';
import portraitTwo from '@assets/generated_images/mejorando-integrante-2.webp';
import portraitThree from '@assets/generated_images/mejorando-integrante-4.webp';
import portraitFour from '@assets/generated_images/mejorando-integrante-3.webp';

const people = [
  { image: portraitOne, role: 'BIOSEÑALES', degree: 'ING. MECATRÓNICA', school: 'URP' },
  { image: portraitTwo, role: 'HARDWARE', degree: 'ING. MECATRÓNICA', school: 'URP' },
  { image: portraitThree, role: 'ALGORITMOS', degree: 'ING. MECATRÓNICA', school: 'URP' },
  { image: portraitFour, role: 'PLATAFORMA WEB', degree: 'ING. DE SISTEMAS', school: 'USMP' },
];

export function Scene5() {
  return (
    <motion.section
      className="scene"
      initial={{ clipPath: 'inset(0 0 0 100%)', rotateY: -3 }}
      animate={{ clipPath: 'inset(0 0 0 0)', rotateY: 0 }}
      exit={{ scale: .9, opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
      transition={{ duration: .7, ease: [0.77, 0, .18, 1] }}
      style={{ background: '#e9eee8', color: 'var(--ink)' }}
    >
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(138deg,#f4f2e9 0%,#e3ece5 59%,#d6e6dd 100%)' }} />
      <div style={{ position: 'absolute', right: '-8%', top: '-32%', width: '54vmin', height: '54vmin', borderRadius: '50%', border: '1px solid rgba(53,127,112,.2)' }} />
      <div style={{ position: 'absolute', left: '6%', top: '8%', color: '#528174' }} className="eyebrow">PERSONAS Y DISCIPLINAS</div>
      <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .45 }} className="headline" style={{ position: 'absolute', left: '5.8%', top: '14%', margin: 0, fontSize: '7.8vmin', color: 'var(--ink)' }}>
        CUATRO MIRADAS<span style={{ color: '#418f78' }}>.</span> <span className="serif" style={{ color: '#418f78' }}>UN PROYECTO.</span>
      </motion.h2>
      <div style={{ position: 'absolute', left: '7%', right: '7%', top: '31%', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2.1%' }}>
        {people.map((person, index) => (
          <motion.article
            key={person.role}
            initial={{ opacity: 0, y: index % 2 ? 25 : -25, rotate: index % 2 ? 1.5 : -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: .24 + index * .17, duration: .6, ease: [0.16,1,.3,1] }}
            style={{ minWidth: 0, position: 'relative', borderTop: '1px solid rgba(12,34,37,.25)', paddingTop: '1.4vmin' }}
          >
            <div style={{ position: 'relative', height: '24vmin', overflow: 'hidden', background: '#cbd8d1' }}>
              <img src={person.image} alt={`Retrato ilustrativo genérico para ${person.role.toLowerCase()}`} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 33%', filter: 'saturate(.78)' }} />
              <div style={{ position: 'absolute', inset: 'auto 0 0', height: '36%', background: 'linear-gradient(transparent,rgba(8,28,29,.45))' }} />
              <span style={{ position: 'absolute', right: '1vmin', top: '1vmin', color: 'white', font: '400 1.55vmin/1 var(--mono)' }}>0{index+1}</span>
            </div>
            <div className="micro" style={{ marginTop: '1.2vmin', color: '#347967', fontSize: '1.55vmin' }}>{person.role}</div>
            <div className="micro" style={{ marginTop: '.65vmin', color: '#526b62', fontSize: '1.5vmin', letterSpacing: '-.025em' }}>{person.degree}</div>
            <div style={{ marginTop: '.45vmin', font: '600 1.5vmin/1.1 var(--display)', letterSpacing: '.08em', color: '#193d38' }}>{person.school}</div>
          </motion.article>
        ))}
      </div>
      <div style={{ position: 'absolute', left: '7%', right: '7%', bottom: '12%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#667b72', borderTop: '1px solid rgba(12,34,37,.16)', paddingTop: '1.25vmin' }}>
        <span className="micro">3 × INGENIERÍA MECATRÓNICA · UNIVERSIDAD RICARDO PALMA</span>
        <span className="micro">1 × SISTEMAS · UNIVERSIDAD DE SAN MARTÍN DE PORRES</span>
      </div>
      <div style={{ position: 'absolute', left: '50%', top: '78%', width: '1px', height: '9%', background: 'linear-gradient(transparent,rgba(53,127,112,.62))' }} />
      <motion.svg viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true" initial={{ opacity: 0, pathLength: 0 }} animate={{ opacity: [.0, .7, 0], pathLength: [0, 1, 1] }} transition={{ delay: 4.02, duration: .78, times: [0, .7, 1], ease: 'easeInOut' }} style={{ position: 'absolute', left: '14%', top: '76%', width: '72%', height: '11%' }}>
        <path d="M0 0V65L200 118L390 65L500 142L610 65L800 118L1000 0" fill="none" stroke="#418f78" strokeWidth="2" />
        <circle cx="500" cy="142" r="6" fill="#418f78" />
      </motion.svg>
      <div className="film-corner" style={{ color: 'rgba(12,34,37,.46)' }}><i className="corner-dot" /> 05 <span>·</span> EQUIPO UNIVERSITARIO</div>
      <div style={{ position: 'absolute', right: '6%', top: '8%', font: '400 1.5vmin/1.4 var(--mono)', color: '#75867e' }}>RETRATOS ILUSTRATIVOS · SIN NOMBRES REALES</div>
    </motion.section>
  );
}
