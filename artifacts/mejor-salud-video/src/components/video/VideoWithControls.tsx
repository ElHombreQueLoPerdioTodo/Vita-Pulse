import { useCallback, useEffect, useRef, useState } from 'react';
import { SCENE_DURATIONS } from './VideoTemplate';
import VideoTemplate from './VideoTemplate';
import { useSceneControls } from './useSceneControls';
import { SCENE_DETAILS } from './sceneMeta';

function formatTime(ms: number) {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function Icon({ name }: { name: 'play' | 'pause' | 'repeat' | 'volume' | 'mute' | 'up' | 'down' }) {
  const paths = {
    play: <path d="m9 6 10 6-10 6z" fill="currentColor" stroke="none" />,
    pause: <><path d="M8 6h3v12H8z" fill="currentColor" stroke="none" /><path d="M14 6h3v12h-3z" fill="currentColor" stroke="none" /></>,
    repeat: <><path d="M4 8V5l3 3-3 3V8h12a3 3 0 0 1 3 3" /><path d="M20 16v3l-3-3 3-3v3H8a3 3 0 0 1-3-3" /></>,
    volume: <><path d="M4 10v4h3l4 3V7l-4 3H4Z" /><path d="M14 9a5 5 0 0 1 0 6m2-8a8 8 0 0 1 0 10" /></>,
    mute: <><path d="M4 10v4h3l4 3V7l-4 3H4Z" /><path d="m15 10 5 5m0-5-5 5" /></>,
    up: <path d="m6 14 6-6 6 6" />,
    down: <path d="m6 10 6 6 6-6" />,
  };
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function VideoWithControls() {
  const browser = globalThis as any;
  const isIframed = !!browser.window && browser.window.self !== browser.window.top;
  const {
    sceneKeys, activeIndex, locked, paused, mountKey, tick,
    durations, activeDuration, activeStartTime, totalDuration,
    onSceneChange, jumpTo, toggleLock, togglePause,
  } = useSceneControls(SCENE_DURATIONS);
  const [muted, setMuted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [tapPinned, setTapPinned] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const sensorRef = useRef<any>(null);
  const elapsedBaseRef = useRef(0);

  const handleJumpTo = useCallback((index: number) => {
    jumpTo(index);
    const key = sceneKeys[index];
    const details = SCENE_DETAILS[key];
    if (!details?.filePath) return;
    browser.window.parent.postMessage({
      type: 'REPLIT_VIDEO_SCENE_SELECTED',
      payload: { sceneIndex: index, sceneCount: sceneKeys.length, sceneTitle: details.title, filePath: details.filePath, lineNumber: 1 },
    }, '*');
  }, [browser.window, jumpTo, sceneKeys]);

  useEffect(() => {
    setElapsed(0);
    elapsedBaseRef.current = 0;
  }, [tick]);
  useEffect(() => {
    if (paused) return;
    const start = browser.performance.now();
    const id = browser.window.setInterval(() => setElapsed(elapsedBaseRef.current + browser.performance.now() - start), 60);
    return () => {
      browser.window.clearInterval(id);
      elapsedBaseRef.current += browser.performance.now() - start;
    };
  }, [tick, paused]);
  useEffect(() => {
    if (!(collapsed && tapPinned)) return;
    const browserDocument = browser.document;
    const onPointerDown = (event: any) => {
      if (event.pointerType !== 'mouse' && sensorRef.current && !sensorRef.current.contains(event.target)) setTapPinned(false);
    };
    browserDocument.addEventListener('pointerdown', onPointerDown);
    return () => browserDocument.removeEventListener('pointerdown', onPointerDown);
  }, [collapsed, tapPinned]);

  const visible = !collapsed || hovering || tapPinned;
  const toggleCollapsed = () => {
    setCollapsed((current) => {
      if (!current) { setHovering(false); setTapPinned(false); }
      return !current;
    });
  };
  const progress = activeDuration ? Math.min(1, elapsed / activeDuration) : 0;
  const totalElapsed = Math.min(totalDuration, activeStartTime + Math.min(elapsed, activeDuration));

  if (!isIframed) return <VideoTemplate />;
  return (
    <div className="relative h-screen w-full">
      <VideoTemplate
        key={mountKey}
        durations={durations}
        loop
        paused={paused}
        muted={muted}
        onSceneChange={onSceneChange}
      />
      <div
        ref={sensorRef}
        className="control-sensor"
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovering(true); }}
        onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovering(false); }}
        onPointerDown={(event) => { if (event.pointerType !== 'mouse' && collapsed) setTapPinned(true); }}
      >
        <div className={`control-bar ${visible ? '' : 'is-hidden'}`} aria-hidden={!visible}>
          <button className="control-button" onClick={togglePause} aria-label={paused ? 'Reproducir' : 'Pausar'} title={paused ? 'Reproducir' : 'Pausar'}>
            <Icon name={paused ? 'play' : 'pause'} />
          </button>
          <button className="control-button" onClick={toggleLock} aria-pressed={locked} aria-label={locked ? 'Repetir escena: activado' : 'Repetir escena'} title="Repetir escena actual">
            <Icon name="repeat" />
          </button>
          <button className="control-button" onClick={() => setMuted((current) => !current)} aria-pressed={muted} aria-label={muted ? 'Activar audio' : 'Silenciar'}>
            <Icon name={muted ? 'mute' : 'volume'} />
          </button>
          <div className="control-divider" />
          <div className="progress-segments" aria-label="Escenas del video">
            {sceneKeys.map((key, index) => (
              <button key={key} className="progress-segment" onClick={() => handleJumpTo(index)} aria-label={`Ir a escena ${index + 1}`} aria-current={index === activeIndex ? 'true' : undefined}>
                <div className="progress-fill" style={{ width: `${index < activeIndex ? 100 : index === activeIndex ? progress * 100 : 0}%` }} />
              </button>
            ))}
          </div>
          <span className="control-meta">{activeIndex + 1}/{sceneKeys.length}</span>
          <span className="control-meta">{formatTime(totalElapsed)} / {formatTime(totalDuration)}</span>
          <button className="control-button" onClick={toggleCollapsed} aria-expanded={!collapsed} aria-label={collapsed ? 'Mostrar controles' : 'Ocultar controles'}>
            <Icon name={collapsed ? 'up' : 'down'} />
          </button>
        </div>
      </div>
    </div>
  );
}
