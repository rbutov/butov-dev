'use client';

import { useState } from 'react';

import {
  dishes,
  dollars,
  splitBill,
  taxCents,
  totalCents,
} from './split-bill-math';

const people = [
  { name: 'You', color: '#0b7a70' },
  { name: 'Lana', color: '#c02c63' },
  { name: 'Anna', color: '#a94d0c' },
  { name: 'Artem', color: '#6545cb' },
];
const start = [
  [true, true, false, false],
  [false, false, true, false],
  [false, false, false, true],
  [true, true, true, true],
];

/** A receipt where everyone taps what they had. */
export default function SplitBill() {
  const [picks, setPicks] = useState(start);
  const shares = splitBill(picks, people.length);
  const open = shares[people.length]!;

  const toggle = (row: number, person: number) =>
    setPicks((current) =>
      current.map((dish, i) =>
        i === row ? dish.map((on, j) => (j === person ? !on : on)) : dish
      )
    );

  return (
    <div className="bill">
      <div className="bill-paper">
        <p className="bill-title">The Corner Table</p>
        <ul>
          {dishes.map((dish, row) => (
            <li key={dish.name} className="bill-row">
              <span className="bill-dish">{dish.name}</span>
              <span
                role="group"
                aria-label={`Who had the ${dish.name}?`}
                className="bill-people"
              >
                {people.map((person, index) => (
                  <button
                    key={person.name}
                    type="button"
                    aria-pressed={picks[row]![index]}
                    className="bill-person"
                    style={{ '--person': person.color } as React.CSSProperties}
                    onClick={() => toggle(row, index)}
                  >
                    {person.name}
                  </button>
                ))}
              </span>
              <span className="bill-price">{dollars(dish.cents)}</span>
            </li>
          ))}
        </ul>
        <p className="bill-line">
          <span>Tax</span>
          <span>{dollars(taxCents)}</span>
        </p>
        <p className="bill-line bill-total">
          <span>Total</span>
          <span>{dollars(totalCents)}</span>
        </p>
      </div>
      <dl className="bill-shares">
        {people.map((person, index) => (
          <div
            key={person.name}
            style={
              {
                '--person': person.color,
                '--part': shares[index]! / totalCents,
              } as React.CSSProperties
            }
          >
            <dt>{person.name}</dt>
            <dd>{dollars(shares[index]!)}</dd>
          </div>
        ))}
      </dl>
      <p role="status" className="demo-status">
        {open > 0
          ? `${dollars(open)} still needs someone.`
          : `All ${dollars(totalCents)} is covered, to the cent.`}
      </p>
    </div>
  );
}
