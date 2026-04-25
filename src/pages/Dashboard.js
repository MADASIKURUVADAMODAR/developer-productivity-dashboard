import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import MetricsContainer from '../components/MetricsContainer';
import MetricsCharts from '../components/MetricsCharts';
import StatsCard from '../components/StatsCard';
import DashboardCard from '../components/DashboardCard';
import { useDeveloperInsights } from '../hooks/useDeveloperInsights';
import { generateAdvice } from '../utils/reasoning';

function Dashboard() {
  // Local state used to simulate account connection status.
  const [githubConnected, setGithubConnected] = useState(false);
  const [jiraConnected, setJiraConnected] = useState(false);

  const {
    developers,
    months,
    selectedDeveloper,
    selectedMonth,
    setSelectedDeveloper,
    setSelectedMonth,
    selectedMetrics,
    selectedTeam,
    bugTrend,
  } = useDeveloperInsights();

  const advice = generateAdvice(selectedMetrics);

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-layout">
        <Sidebar
          githubConnected={githubConnected}
          jiraConnected={jiraConnected}
          onConnectGitHub={() => setGithubConnected(true)}
          onConnectJira={() => setJiraConnected(true)}
          developers={developers}
          selectedDeveloper={selectedDeveloper}
          onSelectDeveloper={setSelectedDeveloper}
          months={months}
          selectedMonth={selectedMonth}
          onSelectMonth={setSelectedMonth}
        />

        <MetricsContainer
          title="Developer Overview"
          description={`Showing metrics for ${selectedMetrics.developerName} in ${selectedMetrics.month}. Team view: ${selectedTeam}. Click a developer name to filter the dashboard.`}
        >
          <div className="dashboard-content">
            <div className="stats-grid">
              <StatsCard label="Cycle Time" value={`${selectedMetrics.avg_cycle_time_days} days`} accentClass="accent-commits" />
              <StatsCard label="Lead Time" value={`${selectedMetrics.avg_lead_time_days} days`} accentClass="accent-prs" />
              <StatsCard label="PR Throughput" value={selectedMetrics.pr_throughput} accentClass="accent-assigned" />
              <StatsCard label="Deployment Frequency" value={selectedMetrics.deployment_frequency} accentClass="accent-completed" />
            </div>

            <div className="summary-grid">
              <DashboardCard
                title="Bug Rate"
                value={selectedMetrics.bug_rate_display}
                subtitle={`Pattern Hint: ${selectedMetrics.pattern_hint}`}
              />
              <DashboardCard
                title="Reasoning Layer"
                value="Next Step"
                subtitle="The dashboard now explains why a metric looks healthy or risky."
              />
              <DashboardCard
                title="GitHub Status"
                value={githubConnected ? 'Connected' : 'Not Connected'}
                subtitle="Use sidebar button to connect GitHub account"
              />
              <DashboardCard
                title="Jira Status"
                value={jiraConnected ? 'Connected' : 'Not Connected'}
                subtitle="Use sidebar button to connect Jira account"
              />
            </div>

            <MetricsCharts
              metrics={selectedMetrics}
              teamAverageLeadTime={selectedMetrics.team_avg_lead_time_days}
              bugTrend={bugTrend}
              teamName={selectedTeam}
            />

            <div className="next-steps-box">
              <h3>Next Steps</h3>
              <p>{advice}</p>
            </div>
          </div>
        </MetricsContainer>
      </main>
    </div>
  );
}

export default Dashboard;
