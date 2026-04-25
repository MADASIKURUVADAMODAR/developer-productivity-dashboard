// Mock data service for internship assignment.
// In a real project, this file can be replaced with real API calls.

const mockDeveloperMetrics = {
  developerName: 'Alex Johnson',
  totalCommits: 128,
  pullRequests: 24,
  jiraAssignedTasks: 19,
  jiraCompletedTasks: 14,
};

export function getDeveloperMetrics() {
  // Returning static data keeps initial project setup simple.
  return mockDeveloperMetrics;
}
