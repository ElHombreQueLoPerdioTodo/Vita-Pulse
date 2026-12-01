import { motion } from 'framer-motion';

export function Scene3() {
  return (
    <motion.section
      className="scene"
      initial={{ clipPath: 'circle(0% at 50% 50%)', scale: .96 }}
      animate={{ clipPath: 'circle(150% at 50% 50%)', scale: 1 }}
      exit={{ clipPath: 'circle(0% at 50% 50%)', scale: .96 }}
      transition={{ duration: .72, ease: [0.22, 1, .36, 1] }}
      style={{ background: 'var(--paper)', color: 'var(--ink)' }}
    >
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 53% 50%, #e5efe7, transparent 56%)' }} />
      <div style={{ position: 'absolute', left: '6%', top: '12%', color: '#527d70' }} className="eyebrow">MÉTODO · PROCESAMIENTO DIGITAL</div>
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .18, duration: .56 }}
        className="headline"
        style={{ position: 'absolute', left: '5.6%', top: '22%', margin: 0, fontSize: '8.2vmin', maxWidth: '60%', color: 'var(--ink)' }}
      >FILTRADO <span className="serif" style={{ color: '#357f70' }}>DE FOURIER</span></motion.h2>
      <div style={{ position: 'absolute', left: '6%', top: '42%', width: '43%', height: '35%', borderLeft: '1px solid rgba(12,34,37,.16)', borderBottom: '1px solid rgba(12,34,37,.16)' }}>
        <div className="micro" style={{ position: 'absolute', top: '-2.7vmin', left: 0, color: '#63817a' }}>RUIDO / SEÑAL · DIAGRAMA CONCEPTUAL</div>
        <svg viewBox="0 0 500 190" preserveAspectRatio="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
          <path d="M0 96 L20 66 L43 127 L64 55 L84 102 L106 82 L128 112 L150 42 L172 158 L190 27 L211 135 L230 91 L253 104 L272 72 L295 129 L316 44 L338 155 L359 58 L381 116 L404 82 L426 110 L448 72 L470 99 L500 91" fill="none" stroke="rgba(12,34,37,.28)" strokeWidth="2" strokeDasharray="5 5" />
          <motion.path d="M0 96 H72 L88 92 L101 100 L116 76 L127 121 L139 48 L153 148 L166 89 H245 L260 94 H321 L336 91 L349 100 L365 56 L378 142 L392 89 H500" fill="none" stroke="#388d78" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: .55, duration: 2.2, ease: 'easeInOut' }} />
        </svg>
        <span className="micro" style={{ position: 'absolute', left: 0, bottom: '-3.5vmin', color: '#7c9189' }}>RUIDO</span>
        <span className="micro" style={{ position: 'absolute', right: 0, bottom: '-3.5vmin', color: '#357f70' }}>SEÑAL PROCESADA</span>
      </div>
      <motion.div
        initial={{ scale: .55, rotate: -35, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: .72, delay: .35, ease: [0.16, 1, .3, 1] }}
        style={{ position: 'absolute', right: '11%', top: '31%', width: '26vmin', height: '26vmin', display: 'grid', placeItems: 'center' }}
      >
        <svg className="orbit" viewBox="0 0 240 240" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <circle cx="120" cy="120" r="105" fill="none" stroke="#b7d6c9" strokeWidth="1.2" strokeDasharray="1 7" />
          <circle cx="120" cy="120" r="86" fill="none" stroke="#73b59e" strokeWidth="1.5" strokeDasharray="22 12 3 12" />
          <path d="M120 25V42M120 198V215M25 120H42M198 120H215" stroke="#357f70" strokeWidth="2" />
        </svg>
        <div style={{ width: '65%', height: '65%', borderRadius: '50%', border: '1px solid rgba(53,127,112,.42)', display: 'grid', placeItems: 'center', background: 'rgba(241,247,239,.74)' }}>
          <svg viewBox="0 0 140 50" style={{ width: '84%' }} aria-hidden="true"><path d="M0 26H25L33 22L39 29L47 8L55 43L63 24H82L90 22L96 27L104 9L112 40L119 24H140" fill="none" stroke="#388d78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8, duration: .4 }} style={{ position: 'absolute', right: '9%', bottom: '17%', width: '29%', margin: 0, color: '#5b746c', font: '500 2.15vmin/1.5 var(--serif)' }}>
        Filtrado de Fourier para explorar señales ECG más limpias.
      </motion.p>
      <motion.div
        initial={{ clipPath: 'circle(50%)', opacity: 0, rotate: 0 }}
        animate={{ clipPath: ['circle(50%)', 'polygon(50% 0%,100% 20%,90% 76%,50% 100%,10% 76%,0% 20%)'], opacity: [0, .75], rotate: 8 }}
        transition={{ delay: 3.92, duration: .65, ease: 'easeInOut' }}
        style={{ position: 'absolute', right: '11%', top: '31%', width: '26vmin', height: '26vmin', border: '1px solid rgba(53,127,112,.6)', borderRadius: '50%' }}
      />
      <div style={{ position: 'absolute', right: '6%', top: '13%', color: '#779187' }} className="micro">FRECUENCIA → FORMA</div>
      <div className="film-corner" style={{ color: 'rgba(12,34,37,.48)' }}><i className="corner-dot" /> 03 <span>·</span> ALGORITMOS</div>
    </motion.section>
  );
}
