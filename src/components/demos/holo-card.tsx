'use client';

import { type PointerEvent, useRef, useState } from 'react';

const prints = [
  {
    file: 'card-first',
    label: 'First print',
    value: '$1,240.00',
    alt: 'A trading card called Dragon’s Eye with a red “1st print” stamp.',
  },
  {
    file: 'card-later',
    label: 'Later print',
    value: '$38.00',
    alt: 'The same card, Dragon’s Eye, without the stamp.',
  },
];

/** A card that catches the light, and the stamp that changes its value. */
export default function HoloCard() {
  const [print, setPrint] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const current = prints[print]!;

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const node = card.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const at = (value: number, size: number) =>
      Math.min(1, Math.max(0, value / size));
    node.dataset.held = '';
    node.style.setProperty(
      '--mx',
      `${at(event.clientX - box.left, box.width)}`
    );
    node.style.setProperty(
      '--my',
      `${at(event.clientY - box.top, box.height)}`
    );
  }
  function onPointerLeave() {
    const node = card.current;
    if (!node) return;
    delete node.dataset.held;
    node.style.removeProperty('--mx');
    node.style.removeProperty('--my');
  }

  return (
    <div className="holo">
      <div
        className="holo-scene"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onPointerCancel={onPointerLeave}
      >
        <div ref={card} className="holo-card">
          <picture className="contents">
            <img
              src={`/products/holo-guru/${current.file}.webp`}
              alt={current.alt}
              width={504}
              height={704}
              loading="lazy"
              draggable={false}
            />
          </picture>
          <span aria-hidden="true" className="holo-foil" />
          <span aria-hidden="true" className="holo-glare" />
        </div>
      </div>
      <fieldset className="holo-prints">
        <legend className="sr-only">Which print is it?</legend>
        {prints.map((item, index) => (
          <label key={item.file} className="holo-print">
            <input
              type="radio"
              name="holo-print"
              checked={print === index}
              onChange={() => setPrint(index)}
            />
            <span>{item.label}</span>
            <span className="holo-value">{item.value}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
