/**
 * A word that explains itself: <gloss note="…">word</gloss> shows the note in a box above the
 * word on hover or keyboard focus, and hands it to screen readers through aria-describedby.
 * A tap opens the note and the next tap anywhere on the page closes it, since a phone has no hover.
 */
import React, {useEffect, useId, useRef, useState} from 'react';

export default function Gloss({note, children}) {
  const id = useId();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    // A tap on the word itself is left to its own click, which toggles the note shut.
    const close = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <span
      ref={ref}
      className={open ? 'kl-gloss kl-gloss--open' : 'kl-gloss'}
      tabIndex={0}
      aria-describedby={id}
      onClick={() => setOpen((wasOpen) => !wasOpen)}>
      {children}
      <span className="kl-gloss-note" role="tooltip" id={id}>
        {note}
      </span>
    </span>
  );
}
