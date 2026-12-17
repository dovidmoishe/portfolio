export interface ContributionDay {
  date: string;
  level: number;
  count: number;
}

export interface ContributionCalendar {
  total: number;
  weeks: ContributionDay[][];
}

const USERNAME = "dovidmoishe";

export async function getContributionCalendar(): Promise<ContributionCalendar | null> {
  try {
    const response = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
      next: { revalidate: 60 * 60 * 6 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const html = await response.text();

    const counts = new Map<string, number>();
    for (const match of html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>(No|\d+) contributions?/g)) {
      counts.set(match[1], match[2] === "No" ? 0 : Number(match[2]));
    }

    const days: ContributionDay[] = [];
    for (const match of html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*id="(contribution-day-component-[\d-]+)"[^>]*data-level="(\d)"/g)) {
      days.push({ date: match[1], level: Number(match[3]), count: counts.get(match[2]) ?? 0 });
    }
    if (days.length < 300) return null;

    days.sort((a, b) => a.date.localeCompare(b.date));
    const weeks: ContributionDay[][] = [];
    for (const day of days) {
      const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
      if (weekday === 0 || weeks.length === 0) weeks.push([]);
      weeks[weeks.length - 1].push(day);
    }

    const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
    const total = totalMatch ? Number(totalMatch[1].replace(/,/g, "")) : days.reduce((sum, day) => sum + day.count, 0);
    return { total, weeks };
  } catch {
    return null;
  }
}
