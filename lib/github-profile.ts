type Language = { name: string; count: number; color: string };
export type PublicProfile = {
  days: [string, number, number][];
  languages: Language[];
};

const source = 'https://raw.githubusercontent.com/lucast1574/lucast1574/main/assets/profile.json';

export async function getPublicProfile(): Promise<PublicProfile | null> {
  try {
    const response = await fetch(source, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(3000) });
    if (!response.ok) return null;
    const { days, languages } = await response.json();
    if (!Array.isArray(days) || days.length < 360 || days.length > 371 ||
      !days.every(([day, level, count]) => /^\d{4}-\d\d-\d\d$/.test(day) && Number.isInteger(level) && level >= 0 && level <= 4 && Number.isInteger(count)) ||
      !Array.isArray(languages) || !languages.length ||
      !languages.every(l => typeof l.name === 'string' && Number.isInteger(l.count) && l.count > 0 && /^#[\da-f]{6}$/i.test(l.color))) return null;
    return { days, languages: languages.slice(0, 5) };
  } catch {
    return null;
  }
}
