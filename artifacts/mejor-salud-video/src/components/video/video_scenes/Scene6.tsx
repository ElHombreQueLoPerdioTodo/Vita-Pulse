import { motion } from 'framer-motion';

export function Scene6() {
  return (
    <motion.section
      className="scene"
      initial={{ clipPath: 'circle(0% at 50% 79%)', scale: .97 }}
      animate={{ clipPath: 'circle(150% at 50% 79%)', scale: 1 }}
      exit={{ clipPath: 'circle(0% at 50% 79%)', scale: 1.04, opacity: .94 }}
      transition={{ duration: .72, ease: [0.22, 1, .36, 1] }}
      style={{ background: '#f2f1e9', color: 'var(--ink)' }}
    >
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 42%, #fbfaf3, #e8eee7 82%)' }} />
      <div style={{ position: 'absolute', left: '50%', top: '12%', width: '1px', height: '12%', background: 'linear-gradient(transparent,rgba(53,127,112,.5))' }} />
      <motion.div
        initial={{ opacity: 0, scale: .9, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: .66, delay: .12, ease: [0.16,1,.3,1] }}
        style={{ position: 'absolute', top: '28%', width: '100%', textAlign: 'center' }}
      >
        <div className="eyebrow" style={{ color: '#558375', marginBottom: '2.4vmin' }}>UN PROYECTO PARA CUIDAR LO QUE NO SIEMPRE SE VE</div>
        <h1 className="headline" style={{ fontSize: '16vmin', margin: 0, color: '#102f31', letterSpacing: '-.09em' }}>MEJOR <span className="serif" style={{ color: '#398f78' }}>SALUD</span></h1>
      </motion.div>
      <motion.svg viewBox="0 0 1000 140" preserveAspectRatio="none" aria-hidden="true" animate={{ scaleX: [1, 1, .22], opacity: [1, 1, .45] }} transition={{ delay: 4.02, duration: .4, times: [0, .42, 1], ease: 'easeInOut' }} style={{ position: 'absolute', left: '18%', top: '56%', width: '64%', height: '11%', transformOrigin: '50% 50%' }}>
        <motion.path d="M0 70 H236 L266 66 L285 74 L304 69 H397 L423 64 L441 85 L461 34 L480 108 L499 67 L517 70 H616 L642 67 L659 71 H765 L790 64 L809 70 H1000" fill="none" stroke="#398f78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.15, delay: .55, ease: 'easeInOut' }} />
      </motion.svg>
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.42, duration: .5 }} style={{ position: 'absolute', top: '70%', width: '100%', margin: 0, textAlign: 'center', font: '500 3vmin/1.2 var(--serif)', color: '#355851' }}>
        Prevención, señales limpias y privacidad clínica.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.57, duration: .35 }} style={{ position: 'absolute', top: '84%', width: '100%', textAlign: 'center', color: '#788a82' }} className="micro">
        Proyecto universitario · metas de desarrollo, no resultados clínicos comprobados.
      </motion.div>
      <div style={{ position: 'absolute', top: '91%', width: '100%', textAlign: 'center', color: '#92a097', font: '400 1.25vmin/1.2 var(--mono)', letterSpacing: '.1em' }}>URP × USMP</div>
    </motion.section>
  );
}
