import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

function formatValue(value) {
  return Number.isInteger(value) ? value : value.toFixed(1);
}

function MetricsCharts({ metrics, teamAverageLeadTime, bugTrend, teamName }) {
  const barData = [
    {
      name: 'Lead Time',
      value: metrics.avg_lead_time_days,
      threshold: 4,
      unit: 'days',
      isRiskMetric: true,
    },
    {
      name: 'Cycle Time',
      value: metrics.avg_cycle_time_days,
      threshold: 5,
      unit: 'days',
      isRiskMetric: true,
    },
    {
      name: 'PR Throughput',
      value: metrics.pr_throughput,
      threshold: 2,
      unit: 'merged PRs',
      isRiskMetric: false,
    },
    {
      name: 'Deployment Frequency',
      value: metrics.deployment_frequency,
      threshold: 2,
      unit: 'deployments',
      isRiskMetric: false,
    },
    {
      name: 'Bug Rate',
      value: metrics.bug_rate_pct,
      threshold: 0.4,
      unit: 'ratio',
      isRiskMetric: true,
    },
  ];

  const getBarColor = (item) => {
    if (item.isRiskMetric && item.value > item.threshold) {
      return '#ef4444';
    }

    if (!item.isRiskMetric && item.value >= item.threshold) {
      return '#16a34a';
    }

    return '#3b82f6';
  };

  const comparisonData = [
    {
      name: metrics.developerName,
      leadTime: metrics.avg_lead_time_days,
    },
  ];

  return (
    <div className="charts-grid">
      <section className="chart-panel chart-panel--full">
        <div className="chart-panel__header">
          <h3>Core Metrics</h3>
          <p>Selected developer metrics with threshold-based coloring.</p>
        </div>

        <div className="chart-box chart-box--large">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={barData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value, name, props) => {
                  const suffix = props.payload.unit === 'ratio' ? '' : ` ${props.payload.unit}`;
                  return [`${formatValue(value)}${suffix}`, name];
                }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {barData.map((entry) => (
                  <Cell key={entry.name} fill={getBarColor(entry)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="chart-panel">
        <div className="chart-panel__header">
          <h3>Lead Time vs Team Average</h3>
          <p>Comparison against {teamName} average lead time.</p>
        </div>

        <div className="chart-box chart-box--small">
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={comparisonData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => [`${value} days`, 'Lead Time']} />
              <Bar dataKey="leadTime" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <ReferenceLine
                y={teamAverageLeadTime}
                stroke="#ef4444"
                strokeDasharray="5 5"
                label={{ value: 'Team Avg', position: 'right', fill: '#ef4444' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="chart-panel chart-panel--full">
        <div className="chart-panel__header">
          <h3>Bug Rate Trend</h3>
          <p>Month-to-month bug rate movement for the selected developer.</p>
        </div>

        <div className="chart-box chart-box--small">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={bugTrend} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(value) => `${value}%`} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => [`${value}%`, 'Bug Rate']} />
              <Line
                type="monotone"
                dataKey="bug_rate_pct"
                stroke="#0f766e"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

export default MetricsCharts;