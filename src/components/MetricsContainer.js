import React from 'react';

function MetricsContainer({ title, description, children }) {
  // Simple wrapper for dashboard metric sections.
  return (
    <section className="metrics-container">
      <div className="dashboard-header">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      {children}
    </section>
  );
}

export default MetricsContainer;