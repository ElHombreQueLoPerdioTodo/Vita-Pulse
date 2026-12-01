import { motion } from 'framer-motion';

export function Scene4() {
  return (
    <motion.section
      className="scene"
      initial={{ clipPath: 'inset(0 0 100% 0)', y: -10 }}
      animate={{ clipPath: 'inset(0 0 0 0)', y: 0 }}
      exit={{ clipPath: 'polygon(0 0,100% 0,100% 0,0 100%)', scale: 1.04, opacity: 0 }}
      transition={{ duration: .68, ease: [0.72, 0, .2, 1] }}
      style={{ background: '#0b2528' }}
    >
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 67% 48%, rgba(53,127,112,.22), transparent 45%), linear-gradient(120deg,#0b2528,#0e3032 56%,#102527)' }} />
      <div className="scanline" />
      <div className="eyebrow" style={{ position: 'absolute', left: '6%', top: '14%', color: 'var(--jade)' }}>CIBERSEGURIDAD CLÍNICA</div>
      <motion.div
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: .48, delay: .16 }}
        style={{ position: 'absolute', left: '5.7%', top: '29%', maxWidth: '54%' }}
      >
        <h2 className="headline" style={{ margin: 0, fontSize: '8.1vmin', color: 'var(--paper)' }}>PRIVACIDAD,</h2>
        <h2 className="headline serif" style={{ margin: '.06em 0 0', fontSize: '9.6vmin', color: 'var(--jade)' }}>DESDE EL DISEÑO.</h2>
      </motion.div>
      <motion.div initial={{ scale: .7, opacity: 0, rotate: -9 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ delay: .18, duration: .75, ease: [0.16,1,.3,1] }} style={{ position: 'absolute', right: '11%', top: '18%', width: '30vmin', height: '36vmin' }}>
        <svg viewBox="0 0 300 360" style={{ width: '100%', height: '100%', overflow: 'visible' }} aria-hidden="true">
          <path d="M150 16 267 62v93c0 83-47 143-117 187C80 298 33 238 33 155V62L150 16Z" fill="rgba(105,216,189,.035)" stroke="rgba(105,216,189,.15)" strokeWidth="17" />
          <motion.path d="M150 16 267 62v93c0 83-47 143-117 187C80 298 33 238 33 155V62L150 16Z" fill="none" stroke="#69d8bd" strokeWidth="2.4" strokeLinejoin="round" pathLength={1} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.7, delay: .28, ease: 'easeInOut' }} />
          <path d="M70 177h46l13-14 16 30 19-61 17 79 17-34 15 2" fill="none" stroke="#a4e9d6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="150" cy="180" r="70" fill="none" stroke="rgba(105,216,189,.26)" strokeDasharray="2 8" />
        </svg>
      </motion.div>
      <div style={{ position: 'absolute', left: '6%', bottom: '19%', display: 'flex', alignItems: 'center', gap: '1.3vmin', color: 'rgba(242,241,233,.72)' }}>
        <span style={{ width: '4vmin', height: 1, background: 'var(--jade)' }} />
        <span className="micro">DATOS DE PACIENTE: PROTEGIDOS</span>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} style={{ position: 'absolute', right: '14%', bottom: '14%', color: 'rgba(164,233,214,.7)' }} className="micro">CUIDADO DIGITAL · DISEÑO SEGURO</motion.div>
      {[0,1,2,3,4].map((n) => <motion.i key={n} initial={{ opacity: 0, scale: .4 }} animate={{ opacity: [.25,1,.35], scale: [1,1.1,1] }} transition={{ delay: .65+n*.24, duration: 1.4, repeat: Infinity, repeatDelay: .9 }} style={{ position: 'absolute', right: `${14+n*2.8}%`, top: `${30+(n%2)*16}%`, width: 5, height: 5, borderRadius: '50%', background: 'var(--jade)' }} />)}
      <motion.svg viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true" initial={{ opacity: 0, scaleX: .2 }} animate={{ opacity: [0, .75, 0], scaleX: [0.2, 1, 1.08] }} transition={{ delay: 4.05, duration: .72, ease: 'easeOut' }} style={{ position: 'absolute', left: '4%', bottom: '10%', width: '92%', height: '13%', transformOrigin: '50% 50%' }}>
        <path d="M0 80H190L250 50L320 108L410 80H500L590 48L680 108L750 80H1000" fill="none" stroke="rgba(105,216,189,.78)" strokeWidth="2" />
        <circle cx="500" cy="80" r="7" fill="#69d8bd" />
      </motion.svg>
      <div className="film-corner"><i className="corner-dot" /> 04 <span>·</span> PRIVACIDAD CLÍNICA</div>
    </motion.section>
  );
}
