export const DEFAULT_LOGO = "/logo.png";

type MonthDay = readonly [month: number, day: number];

export interface Season {
  from: MonthDay;
  to: MonthDay;
  src: string;
}

export const SEASONS: readonly Season[] = [
  { from: [12, 8], to: [12, 26], src: "/logo-navidad.png" },
  { from: [12, 27], to: [1, 1], src: "/logo-anio-nuevo.png" },
  { from: [1, 2], to: [1, 6], src: "/logo-reyes.png" },
];

const ARGENTINA_TIME_ZONE = "America/Argentina/Buenos_Aires";

const argentinaMonthDayFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: ARGENTINA_TIME_ZONE,
  month: "2-digit",
  day: "2-digit",
});

export interface MonthDayValue {
  month: number;
  day: number;
}

export function todayInArgentina(now: Date = new Date()): MonthDayValue {
  const parts = argentinaMonthDayFormatter.formatToParts(now);
  const monthPart = parts.find((part) => part.type === "month");
  const dayPart = parts.find((part) => part.type === "day");

  return {
    month: monthPart ? Number(monthPart.value) : 0,
    day: dayPart ? Number(dayPart.value) : 0,
  };
}

function toMonthDayNumber([month, day]: MonthDay): number {
  return month * 100 + day;
}

export function getSeasonalLogo(now: Date = new Date()): string {
  const { month, day } = todayInArgentina(now);
  const today = month * 100 + day;

  for (const season of SEASONS) {
    const from = toMonthDayNumber(season.from);
    const to = toMonthDayNumber(season.to);
    const matches =
      from <= to
        ? today >= from && today <= to
        : today >= from || today <= to;

    if (matches) {
      return season.src;
    }
  }

  return DEFAULT_LOGO;
}
