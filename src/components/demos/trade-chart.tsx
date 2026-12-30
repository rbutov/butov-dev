'use client';

import { useState } from 'react';

import { bestTrade, cash, prices, trade } from './trade-math';

const width = 640;
const height = 260;
const low = Math.min(...prices);
const high = Math.max(...prices);
const last = prices.length - 1;
const x = (week: number) => Math.round((week / last) * width);
const y = (week: number) =>
  Math.round(24 + (1 - (prices[week]! - low) / (high - low)) * (height - 48));
const line = prices.map((_, week) => `${x(week)} ${y(week)}`).join('L');
const best = bestTrade();

const signed = (percent: number) =>
  `${percent < 0 ? '−' : '+'}${Math.abs(percent).toFixed(1)}%`;

/** Pick a week to buy and a week to sell, with play money. */
export default function TradeChart() {
  const [buy, setBuy] = useState(17);
  const [sell, setSell] = useState(42);
  const { result, percent } = trade(buy, sell);
  const range = prices
    .slice(buy, sell + 1)
    .map((_, index) => `${x(buy + index)} ${y(buy + index)}`)
    .join('L');

  return (
    <div className="trade" data-loss={percent < 0 || undefined}>
      <div className="trade-head">
        <p>
          <span className="trade-label">
            ${cash.toLocaleString('en-US')} becomes
          </span>
          <output className="trade-result" htmlFor="trade-buy trade-sell">
            ${result.toLocaleString('en-US')}
          </output>
        </p>
        <p className="trade-change">{signed(percent)}</p>
      </div>
      <div className="trade-chart">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={`M${line}`} className="trade-line" />
          <path
            d={`M${x(buy)} ${height}L${range}L${x(sell)} ${height}Z`}
            className="trade-area"
          />
          <path d={`M${range}`} className="trade-held" />
        </svg>
        {[
          { label: 'Buy', week: buy },
          { label: 'Sell', week: sell },
        ].map((point) => (
          <span
            key={point.label}
            aria-hidden="true"
            className="trade-point"
            style={{
              left: `${(point.week / last) * 100}%`,
              top: `${(y(point.week) / height) * 100}%`,
            }}
          >
            {point.label}
          </span>
        ))}
      </div>
      <div className="trade-controls">
        <label htmlFor="trade-buy">
          <span>Buy in week {buy + 1}</span>
          <span>${prices[buy]}</span>
        </label>
        <input
          id="trade-buy"
          type="range"
          min={0}
          max={last - 1}
          value={buy}
          aria-valuetext={`Week ${buy + 1}, $${prices[buy]}`}
          onChange={(event) => {
            const week = Number(event.target.value);
            setBuy(week);
            if (week >= sell) setSell(week + 1);
          }}
        />
        <label htmlFor="trade-sell">
          <span>Sell in week {sell + 1}</span>
          <span>${prices[sell]}</span>
        </label>
        <input
          id="trade-sell"
          type="range"
          min={1}
          max={last}
          value={sell}
          aria-valuetext={`Week ${sell + 1}, $${prices[sell]}`}
          onChange={(event) => {
            const week = Number(event.target.value);
            setSell(week);
            if (week <= buy) setBuy(week - 1);
          }}
        />
      </div>
      <div className="demo-bar">
        <p className="demo-status">
          The best trade here made {signed(best.percent)}. It’s only easy to see
          afterwards.
        </p>
        <button
          type="button"
          className="button button-quiet"
          onClick={() => {
            setBuy(best.buy);
            setSell(best.sell);
          }}
        >
          Show it
        </button>
      </div>
    </div>
  );
}
