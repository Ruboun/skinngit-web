import { useEffect, useRef, useState } from 'react';
import { Brain, Dumbbell, ListChecks, Play, Target, TrendingUp, Utensils } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/* Recorded in the real web app with a demo account: public/showcase/<id>.mp4 + poster <id>.jpg.
   The order matches `showcase.items` in translations.js. */
const CLIPS = [
  { id: 'today', icon: <ListChecks size={20} /> },
  { id: 'goal', icon: <Target size={20} /> },
  { id: 'score', icon: <TrendingUp size={20} /> },
  { id: 'food', icon: <Utensils size={20} /> },
  { id: 'gym', icon: <Dumbbell size={20} /> },
  { id: 'mind', icon: <Brain size={20} /> },
];

export default function Showcase({ t }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(true);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const visible = useRef(false);
  const clip = CLIPS[active];

  // Plays only while on screen, and never by itself for people who prefer reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (!entry.isIntersecting) video.pause();
      else if (!still) video.play().catch(() => {});
    }, { threshold: 0.35 });
    io.observe(video);
    return () => io.disconnect();
  }, [active]);

  const pick = (i) => {
    if (i === active) videoRef.current.play().catch(() => {});
    else setActive(i);
  };

  const onTime = (e) => {
    const { currentTime, duration } = e.currentTarget;
    if (barRef.current && duration) barRef.current.style.transform = `scaleX(${currentTime / duration})`;
  };

  return (
    <div className="showcase-grid">
      <div className="showcase-list">
        {CLIPS.map(({ id, icon }, i) => (
          <button
            key={id} type="button" aria-pressed={i === active}
            className={`showcase-item ${i === active ? 'active' : ''}`} onClick={() => pick(i)}
          >
            <span className="showcase-icon">{icon}</span>
            <span className="showcase-text">
              <strong>{t.items[i].title}</strong>
              <span className="showcase-desc">{t.items[i].desc}</span>
            </span>
            {i === active && <span className="showcase-bar"><span key={id} ref={barRef} /></span>}
          </button>
        ))}
      </div>

      <div className="showcase-stage">
        <div className="phone-glow" />
        <PhoneFrame className="showcase-phone">
          <video
            key={clip.id} ref={videoRef} src={`/showcase/${clip.id}.mp4`} poster={`/showcase/${clip.id}.jpg`}
            muted playsInline preload="metadata" aria-label={t.items[active].title}
            onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onTimeUpdate={onTime}
            onEnded={() => { if (visible.current) setActive((active + 1) % CLIPS.length); }}
            onClick={(e) => (e.currentTarget.paused ? e.currentTarget.play().catch(() => {}) : e.currentTarget.pause())}
          />
          {paused && (
            <button type="button" className="showcase-play" aria-label={t.play} onClick={() => videoRef.current.play().catch(() => {})}>
              <Play size={26} fill="currentColor" />
            </button>
          )}
        </PhoneFrame>
        <p className="showcase-mobile-desc">{t.items[active].desc}</p>
      </div>
    </div>
  );
}
