import { useMemo, useState } from 'react';
import data from '../data.json';

function getPatternHint(metrics) {
  if (!metrics.length) {
    return 'No data available';
  }

  if (metrics.bug_rate_pct > 10) {
    return 'Quality Watch';
  }

  if (metrics.avg_cycle_time_days > 5) {
    return 'Bottleneck Detected';
  }

  return 'Healthy Flow';
}

function average(values) {
  if (!values.length) {
    return 0;
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  return Number((total / values.length).toFixed(1));
}

function parseBugRate(value) {
  return Number(value.replace('%', '')) / 100;
}

function formatPercent(value) {
  return `${(value * 100).toFixed(1)}%`;
}

export function useDeveloperInsights() {
  const developers = useMemo(() => {
    return [...new Set(data.map((item) => item.developer_name))];
  }, []);

  const months = useMemo(() => {
    return [...new Set(data.map((item) => item.month))].sort();
  }, []);

  const [selectedDeveloper, setSelectedDeveloper] = useState(developers[0] || '');
  const [selectedMonth, setSelectedMonth] = useState(months[0] || '');

  const filteredRows = useMemo(() => {
    return data.filter((item) => {
      const developerMatches = selectedDeveloper ? item.developer_name === selectedDeveloper : true;
      const monthMatches = selectedMonth ? item.month === selectedMonth : true;
      return developerMatches && monthMatches;
    });
  }, [selectedDeveloper, selectedMonth]);

  const selectedMetrics = useMemo(() => {
    const bugRateValue = average(filteredRows.map((item) => parseBugRate(item.bug_rate_pct)));
    const cycleTimeValue = average(filteredRows.map((item) => item.avg_cycle_time_days));

    return {
      developerName: selectedDeveloper || 'All Developers',
      month: selectedMonth || 'All Months',
      avg_cycle_time_days: cycleTimeValue,
      avg_lead_time_days: average(filteredRows.map((item) => item.avg_lead_time_days)),
      pr_throughput: average(filteredRows.map((item) => item.merged_prs)),
      deployment_frequency: average(filteredRows.map((item) => item.prod_deployments)),
      bug_rate_pct: bugRateValue,
      bug_rate_display: formatPercent(bugRateValue),
      pattern_hint: getPatternHint({
        bug_rate_pct: bugRateValue * 100,
        avg_cycle_time_days: cycleTimeValue,
      }),
    };
  }, [filteredRows, selectedDeveloper, selectedMonth]);

  return {
    developers,
    months,
    selectedDeveloper,
    selectedMonth,
    setSelectedDeveloper,
    setSelectedMonth,
    filteredRows,
    selectedMetrics,
  };
}