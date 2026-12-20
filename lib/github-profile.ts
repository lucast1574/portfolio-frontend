type Language = { name: string; lines: number; color: string };
export type PublicProfile = {
  days: [string, number, number][];
  languages: Language[];
};

const source = 'https://raw.githubusercontent.com/lucast1574/lucast1574/refs/heads/main/assets/profile.json';

export async function getPublicProfile(): Promise<PublicProfile | null> {
  try {
    const response = await fetch(source, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    if (!response.ok) return null;
    const { days, code: languages } = await response.json();
    if (!Array.isArray(days) || days.length < 360 || days.length > 371 ||
      !days.every(([day, level, count]) => /^\d{4}-\d\d-\d\d$/.test(day) && Number.isInteger(level) && level >= 0 && level <= 4 && Number.isInteger(count)) ||
      !Array.isArray(languages) || !languages.length ||
      !languages.every(l => typeof l.name === 'string' && Number.isInteger(l.lines) && l.lines > 0 && /^#[\da-f]{6}$/i.test(l.color))) return null;
    return { days, languages };
  } catch {
    return null;
  }
}
