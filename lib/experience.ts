// CV dates have month precision. Count each calendar month worked exactly once.
export function monthsWorked(jobs: {start: string; end?: string}[], now = new Date()) {
  const monthIndex = (date: string) => {
    const [year, month] = date.split('-').map(Number);
    return year * 12 + month - 1;
  };
  const current = monthIndex(now.toLocaleDateString('sv-SE', {timeZone: 'America/Lima'}));
  const months = new Set<number>();
  for (const {start, end} of jobs) {
    const last = end ? Math.min(current, monthIndex(end)) : current;
    for (let month = monthIndex(start); month <= last; month++) months.add(month);
  }
  return months.size;
}
