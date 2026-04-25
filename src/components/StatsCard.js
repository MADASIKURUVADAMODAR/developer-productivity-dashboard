import React from 'react';

function StatsCard({ label, value, accentClass }) {
  return (
    <article className={`stats-card ${accentClass || ''}`.trim()}>
      <p className="stats-card__label">{label}</p>
      <p className="stats-card__value">{value}</p>
    </article>
  );
}

export default StatsCard;
