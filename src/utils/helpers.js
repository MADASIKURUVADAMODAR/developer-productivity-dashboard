export function calculateCompletionRate(completed, assigned) {
  if (!assigned) {
    return '0%';
  }

  const rate = (completed / assigned) * 100;
  return `${Math.round(rate)}%`;
}
