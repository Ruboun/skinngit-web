import { useEffect, useRef, useState } from 'react';
import { BicepsFlexed, Clock, Handshake, MapPin } from 'lucide-react';

const SWIPE = 90;
const FLY_MS = 240;

/** Playable sample of the app's buddy cards. Right = grind together, left = not now. */
export default function BuddyDeckDemo({ t }) {
  const [index, setIndex] = useState(0);
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [flying, setFlying] = useState(0);
  const [match, setMatch] = useState(null);
  const startX = useRef(0);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const top = index % t.cards.length;
  const next = (index + 1) % t.cards.length;

  const swipe = (direction) => {
    if (flying || match !== null) return;
    setDragging(false);
    setFlying(direction);
    timer.current = setTimeout(() => {
      if (direction === 1 && t.cards[top].likesYou) setMatch(top);
      setIndex((i) => i + 1);
      setX(0);
      setFlying(0);
    }, FLY_MS);
  };

  const onPointerDown = (e) => {
    if (flying || match !== null || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startX.current = e.clientX;
    setDragging(true);
  };
  const onPointerMove = (e) => { if (dragging) setX(e.clientX - startX.current); };
  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (Math.abs(x) > SWIPE) swipe(x > 0 ? 1 : -1);
    else setX(0);
  };
  const onPointerCancel = () => { setDragging(false); setX(0); };

  const shift = flying ? flying * 520 : x;

  return (
    <div className="deck-demo">
      <div className="deck-stack">
        <div className="deck-card deck-card-next" aria-hidden="true"><CardFace card={t.cards[next]} t={t} /></div>
        <div
          key={index}
          className={`deck-card deck-card-top ${dragging ? 'dragging' : ''}`}
          style={{ transform: `translateX(${shift}px) rotate(${shift / 28}deg)` }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
        >
          <CardFace card={t.cards[top]} t={t} />
          <span className="deck-stamp deck-stamp-yes" aria-hidden="true" style={{ opacity: Math.min(Math.max(shift / SWIPE, 0), 1) }}>{t.yes}</span>
          <span className="deck-stamp deck-stamp-no" aria-hidden="true" style={{ opacity: Math.min(Math.max(-shift / SWIPE, 0), 1) }}>{t.no}</span>
        </div>

        {match !== null && (
          <div className="deck-match" role="status">
            <Handshake size={48} />
            <h3>{t.matchTitle}</h3>
            <p>{t.matchText.replace('{name}', t.cards[match].name)}</p>
            <button type="button" className="deck-match-btn" onClick={() => setMatch(null)}>{t.keepLooking}</button>
          </div>
        )}
      </div>

      <div className="deck-actions">
        <button type="button" className="deck-btn" onClick={() => swipe(-1)} disabled={match !== null}><Clock size={20} /> {t.no}</button>
        <button type="button" className="deck-btn deck-btn-yes" onClick={() => swipe(1)} disabled={match !== null}><BicepsFlexed size={20} /> {t.yes}</button>
      </div>
      <p className="deck-note">{t.demoNote}</p>
    </div>
  );
}

function CardFace({ card, t }) {
  return (
    <div className="deck-face">
      <img className="deck-photo" src={`/images/buddies/${card.photo}.webp`} alt="" width="720" height="960" draggable={false} />
      <div className="deck-info">
        {card.likesYou && <span className="deck-pill">{t.likesYou}</span>}
        <strong>{card.name}, {card.age}</strong>
        <p>{t.lookingFor} {card.goal}</p>
        <small><MapPin size={13} /> {card.meta}</small>
      </div>
    </div>
  );
}
