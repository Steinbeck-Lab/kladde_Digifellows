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

  // On phones the note spans its text block but sits on the word's first line: measure how far
  // the block starts left of that line, and how wide it is, for the CSS to use.
  const place = () => {
    const word = ref.current;
    const block = word.closest('p, li, dd, td, blockquote') ?? word.parentElement;
    const firstLine = word.getClientRects()[0];
    const area = block.getBoundingClientRect();
    word.style.setProperty('--kl-gloss-left', `${area.left - firstLine.left}px`);
    word.style.setProperty('--kl-gloss-width', `${area.width}px`);
  };

  const toggle = () => {
    if (!open) place();
    setOpen(!open);
  };

  return (
    <span
      ref={ref}
      className={open ? 'kl-gloss kl-gloss--open' : 'kl-gloss'}
      tabIndex={0}
      aria-describedby={id}
      onClick={toggle}>
      {children}
      <span className="kl-gloss-note" role="tooltip" id={id}>
        {note}
      </span>
    </span>
  );
}
