import { motion } from 'framer-motion';
import labImage from '@assets/generated_images/mejorando-mision-lab.webp';

export function Scene2() {
  return (
    <motion.section
      className="scene"
      initial={{ clipPath: 'inset(0 0 0 100%)', scale: 1.06 }}
      animate={{ clipPath: 'inset(0 0 0 0)', scale: 1 }}
      exit={{ clipPath: 'inset(0 100% 0 0)', scale: 1.06, opacity: 0 }}
      transition={{ duration: 0.68, ease: [0.77, 0, 0.18, 1] }}
      style={{ background: '#102d30' }}
    >
      <img className="scene-image" src={labImage} alt="" style={{ opacity: 0.5, objectPosition: 'center 52%' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,27,29,.16), rgba(8,27,29,.93) 74%)' }} />
      <motion.div
        initial={{ opacity: 0, rotateY: -8, x: -24 }}
        animate={{ opacity: 1, rotateY: 0, x: 0 }}
        transition={{ duration: 0.7, delay: .14 }}
        style={{ position: 'absolute', left: '6%', top: '14%', maxWidth: '60%' }}
      >
        <p className="headline" style={{ fontSize: '10.7vmin', margin: 0, color: 'var(--paper)' }}>LEER MEJOR.</p>
        <p className="headline serif" style={{ fontSize: '11.5vmin', margin: '.02em 0 0', color: 'var(--jade)' }}>A TIEMPO.</p>
      </motion.div>
      <div style={{ position: 'absolute', right: '6%', top: '19%', width: '27%', color: 'var(--paper)' }}>
        <div className="eyebrow" style={{ color: 'var(--jade-pale)', marginBottom: '1.1vmin' }}>01 / BIOSEÑALES · ECG</div>
        <p style={{ font: '500 2.45vmin/1.35 var(--serif)', margin: 0, maxWidth: '24ch' }}>Una señal legible empieza por escuchar lo que importa.</p>
      </div>
      <div style={{ position: 'absolute', left: '6%', right: '6%', bottom: '18%', height: '17%', borderTop: '1px solid rgba(242,241,233,.25)', borderBottom: '1px solid rgba(242,241,233,.18)', background: 'rgba(8,27,29,.55)', backdropFilter: 'blur(8px)' }}>
        <svg viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
          <path d="M0 83 L28 68 L48 94 L67 59 L94 88 L121 76 L143 86 L169 46 L194 121 L216 32 L240 102 L268 75 L302 90 L329 68 L354 84 L380 54 L407 112 L435 37 L458 95 L485 73 L520 90 L548 62 L579 90 L606 43 L632 123 L654 38 L680 98 L709 72 L740 89 L766 58 L796 98 L821 44 L849 112 L876 67 L908 88 L940 70 L970 83 L1000 80" fill="none" stroke="rgba(242,241,233,.37)" strokeWidth="2" strokeDasharray="7 5" />
          <motion.path d="M0 83 H80 L98 79 L111 84 H224 L238 73 L249 97 L262 47 L275 117 L288 77 H415 L429 80 H520 L537 77 L550 85 H645 L659 74 L671 97 L684 49 L697 113 L711 77 H832 L847 81 H1000" className="ecg-path" pathLength={1} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.1, delay: .35, ease: 'easeInOut' }} />
        </svg>
        <span className="micro" style={{ position: 'absolute', left: '1.2%', top: '-2.6vmin', color: 'rgba(242,241,233,.65)' }}>LECTURA · SEÑAL CONCEPTUAL</span>
      </div>
      <div style={{ position: 'absolute', right: '6%', bottom: '8%', display: 'flex', gap: '1.2vmin', alignItems: 'center', color: 'var(--jade-pale)' }} className="micro">PROYECTO DE PREVENCIÓN <span style={{ width: '5vmin', height: 1, background: 'var(--jade)' }} /></div>
      <motion.div
        initial={{ scale: .25, opacity: 0, borderWidth: 0 }}
        animate={{ scale: [0.25, 1.06, 1.34], opacity: [0, .85, 0], borderWidth: [0, 1, 1] }}
        transition={{ delay: 4.12, duration: .72, times: [0, .65, 1], ease: 'easeOut' }}
        style={{ position: 'absolute', right: '16%', bottom: '14%', width: '10vmin', height: '10vmin', border: '1px solid var(--jade)', borderRadius: '50%' }}
      />
      <div className="film-corner"><i className="corner-dot" /> 02 <span>·</span> LECTURA DE SEÑALES</div>
    </motion.section>
  );
}
