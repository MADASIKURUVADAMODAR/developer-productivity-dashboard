import React from 'react';

function Sidebar({
  githubConnected,
  jiraConnected,
  onConnectGitHub,
  onConnectJira,
  developers,
  selectedDeveloper,
  onSelectDeveloper,
  months,
  selectedMonth,
  onSelectMonth,
}) {
  return (
    <aside className="sidebar">
      <h2>Connections</h2>
      <p>Connect your tools to view your latest productivity data.</p>

      <button
        type="button"
        className={`connect-button ${githubConnected ? 'is-connected' : ''}`}
        onClick={onConnectGitHub}
      >
        {githubConnected ? 'GitHub Connected' : 'Connect GitHub'}
      </button>

      <button
        type="button"
        className={`connect-button ${jiraConnected ? 'is-connected' : ''}`}
        onClick={onConnectJira}
      >
        {jiraConnected ? 'Jira Connected' : 'Connect Jira'}
      </button>

      <div className="sidebar-section">
        <h3>Developer</h3>
        <div className="selector-list">
          {developers.map((developerName) => (
            <button
              key={developerName}
              type="button"
              className={`selector-pill ${selectedDeveloper === developerName ? 'is-active' : ''}`}
              onClick={() => onSelectDeveloper(developerName)}
            >
              {developerName}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3>Month</h3>
        <select className="month-select" value={selectedMonth} onChange={(event) => onSelectMonth(event.target.value)}>
          {months.map((month) => (
            <option key={month} value={month}>
              {month}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}

export default Sidebar;
