import React from 'react';

function DashboardCard({ title, value, subtitle }) {
  return (
    <article className="dashboard-card">
      <h3>{title}</h3>
      <p className="dashboard-card__value">{value}</p>
      <p className="dashboard-card__subtitle">{subtitle}</p>
    </article>
  );
}

export default DashboardCard;
