export function generateAdvice(metrics) {
  if (!metrics) {
    return 'No data selected yet.';
  }

  if (metrics.avg_lead_time_days > metrics.team_avg_lead_time_days) {
    return 'You are taking longer than the team average to ship. Check if your PR review rounds are higher than 2.';
  }

  if (metrics.bug_rate_pct > 0.4) {
    return '🚨 Quality Alert: High bug rate detected. Focus on writing more unit tests this week.';
  }

  if (metrics.avg_lead_time_days > 4) {
    return '⏳ Speed Alert: Your PRs are sitting in review too long. Try breaking tasks into smaller chunks.';
  }

  return '✅ Healthy Flow: You are maintaining a great balance of speed and quality. Keep it up!';
}

export function getActionPlan(metrics) {
  if (!metrics) {
    return 'No data selected yet.';
  }

  if (metrics.avg_lead_time_days > 4) {
    return 'Your code is sitting in review too long. Try smaller PRs.';
  }

  if (metrics.bug_rate_pct > 0.4) {
    return 'Consider adding more unit tests to your workflow.';
  }

  return 'Keep maintaining this steady pace!';
}