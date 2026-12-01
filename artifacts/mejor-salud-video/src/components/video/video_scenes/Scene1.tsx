import { motion } from 'framer-motion';
import roomImage from '@assets/fondo_de_pantalla_1796097312989.jpg';

export function Scene1() {
  return (
    <motion.section
      className="scene"
      initial={{ clipPath: 'inset(0 0 0 0)', scale: 1.045 }}
      animate={{ clipPath: 'inset(0 0 0 0)', scale: 1 }}
      exit={{ scale: 1.14, opacity: 0 }}
      transition={{ duration: 0.62, ease: [0.2, 0.7, 0.2, 1] }}
      style={{ background: '#071719' }}
    >
      <img className="scene-image" src={roomImage} alt="" style={{ opacity: 0.39, objectPosition: '45% 50%' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(7,23,25,.96) 0%, rgba(7,23,25,.82) 49%, rgba(7,23,25,.45) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 78% 48%, rgba(105,216,189,.1), transparent 38%)' }} />
      <div style={{ position: 'absolute', left: '5.8%', top: '17%', color: 'var(--jade)' }} className="eyebrow">MEJOR SALUD <span style={{ color: 'rgba(242,241,233,.5)' }}>/ PROYECTO UNIVERSITARIO</span></div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'absolute', left: '5.4%', top: '31%', width: '59%' }}
      >
        <p className="headline" style={{ margin: 0, fontSize: '10.2vmin', color: 'var(--paper)' }}>A VECES,</p>
        <p className="headline serif" style={{ margin: '.03em 0 0', fontSize: '12.2vmin', color: 'var(--jade)' }}>LLEGA TARDE.</p>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 1.42 }}
        style={{ position: 'absolute', left: '5.8%', top: '62%', margin: 0, color: 'rgba(242,241,233,.74)', fontSize: '2.6vmin', letterSpacing: '.005em' }}
      >Una emergencia puede pasar inadvertida.</motion.p>
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', left: '3%', right: '2%', bottom: '13%', width: '95%', height: '26%' }}>
        <path d="M0 155 H155 L180 146 L198 161 L217 150 H282 L303 142 L322 170 L342 84 L359 220 L380 142 L402 155 H492 L515 149 L530 156 H616 L642 141 L658 163 L678 154 H1000" stroke="rgba(105,216,189,.28)" strokeWidth="2" fill="none" />
        <motion.path d="M0 155 H155 L180 146 L198 161 L217 150 H282 L303 142 L322 170 L342 84 L359 220 L380 142 L402 155 H492 L515 149 L530 156 H616 L642 141 L658 163 L678 154 H1000" className="ecg-path" pathLength={1} initial={{ pathLength: 0.2, opacity: 0.35 }} animate={{ pathLength: [0.2, 0.72, 1], opacity: [0.4, 1, 0.72] }} transition={{ duration: 4.3, times: [0, .38, 1], ease: 'linear', repeat: Infinity }} />
      </svg>
      <div style={{ position: 'absolute', right: '6%', top: '23%', width: '25%', height: '34%', border: '1px solid rgba(105,216,189,.18)', borderRadius: 3, background: 'rgba(5,19,21,.28)', display: 'grid', placeItems: 'center' }}>
        <span className="micro" style={{ color: 'rgba(164,233,214,.72)' }}>SEÑAL EN OBSERVACIÓN</span>
        <span style={{ position: 'absolute', width: 7, height: 7, left: 14, top: 14, borderRadius: '50%', background: 'var(--coral)' }} />
      </div>
      <div className="film-corner"><i className="corner-dot" /> 01 <span>·</span> PREVENCIÓN CARDIOVASCULAR</div>
    </motion.section>
  );
}
