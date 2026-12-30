/**
 * Slovak Public Holidays & Košický kraj School Holidays (Spišská Nová Ves)
 * Matches official Eurobus MHD SNV timetable footnotes (valid 13.12.2026 – 11.12.2027)
 * and MŠVVŠ SR school holiday schedules for 2025/2026, 2026/2027, 2027/2028.
 */

export const TZ_SLOVAKIA = 'Europe/Bratislava';

/**
 * Anonymous Gregorian algorithm for Easter Sunday (year -> { month (1-12), day })
 */
export function getEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
}

export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function toIsoDate(year, month, day) {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

export function addDaysIso(isoDate, deltaDays) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return toIsoDate(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

/**
 * Returns day of week for an ISO date string YYYY-MM-DD (0 = Sunday, 6 = Saturday)
 */
export function getDayOfWeek(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/**
 * Current date/time in Europe/Bratislava timezone.
 */
export function getSlovakiaNow(dateObj = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ_SLOVAKIA,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(dateObj).map(p => [p.type, p.value]));
  const hour = Number(parts.hour) % 24;
  const minute = Number(parts.minute);
  const second = Number(parts.second);
  return {
    isoDate: `${parts.year}-${parts.month}-${parts.day}`,
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour,
    minute,
    second,
    minutesNow: hour * 60 + minute,
  };
}

/**
 * Slovak public holidays that are days off (dni pracovného pokoja) where MHD runs on † Sunday/Holiday schedule.
 * Reflects Slovak legislation:
 * - 1.9., 28.10., 17.11. are regular working days (not days off).
 * - In 2026 only: 8.5. and 15.9. were temporarily regular working days (consolidation act);
 *   from 2027 onwards they are days off again.
 */
export function getPublicHoliday(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const md = `${pad2(month)}-${pad2(day)}`;

  const fixed = {
    '01-01': { sk: 'Deň vzniku SR (Nový rok)', en: 'New Year / Republic Day' },
    '01-06': { sk: 'Zjavenie Pána (Traja králi)', en: 'Epiphany' },
    '05-01': { sk: 'Sviatok práce', en: 'Labour Day' },
    '07-05': { sk: 'Sviatok sv. Cyrila a Metoda', en: 'Sts. Cyril & Methodius' },
    '08-29': { sk: 'Výročie SNP', en: 'Slovak National Uprising' },
    '11-01': { sk: 'Sviatok všetkých svätých', en: 'All Saints’ Day' },
    '12-24': { sk: 'Štedrý deň', en: 'Christmas Eve' },
    '12-25': { sk: 'Prvý sviatok vianočný', en: 'Christmas Day' },
    '12-26': { sk: 'Druhý sviatok vianočný', en: 'St. Stephen’s Day' },
  };

  if (year !== 2026) {
    fixed['05-08'] = { sk: 'Deň víťazstva nad fašizmom', en: 'Victory in Europe Day' };
    fixed['09-15'] = { sk: 'Sedembolestná Panna Mária', en: 'Our Lady of Sorrows' };
  }

  if (fixed[md]) return fixed[md];

  // Movable Easter holidays (Good Friday = Easter - 2, Easter Monday = Easter + 1)
  const easter = getEasterSunday(year);
  const easterIso = toIsoDate(year, easter.month, easter.day);
  if (isoDate === addDaysIso(easterIso, -2)) {
    return { sk: 'Veľký piatok', en: 'Good Friday' };
  }
  if (isoDate === addDaysIso(easterIso, 1)) {
    return { sk: 'Veľkonočný pondelok', en: 'Easter Monday' };
  }

  return null;
}

/**
 * Official Košický kraj (Spišská Nová Ves) school holiday periods (MŠVVŠ SR + Eurobus note 10).
 */
export const SCHOOL_HOLIDAY_RANGES = [
  // 2025/2026
  { from: '2025-10-30', to: '2025-10-31', sk: 'Jesenné prázdniny', en: 'Autumn school holidays' },
  { from: '2025-12-22', to: '2026-01-07', sk: 'Vianočné prázdniny', en: 'Christmas school holidays' },
  { from: '2026-03-02', to: '2026-03-06', sk: 'Jarné prázdniny (Košický kraj)', en: 'Spring holidays (Košice region)' },
  { from: '2026-04-02', to: '2026-04-07', sk: 'Veľkonočné prázdniny', en: 'Easter school holidays' },
  { from: '2026-07-01', to: '2026-08-31', sk: 'Letné prázdniny', en: 'Summer school holidays' },

  // 2026/2027 (matches Eurobus PDF footnote 10 exactly)
  { from: '2026-10-29', to: '2026-10-30', sk: 'Jesenné prázdniny', en: 'Autumn school holidays' },
  { from: '2026-12-23', to: '2027-01-07', sk: 'Vianočné prázdniny', en: 'Christmas school holidays' },
  { from: '2027-02-01', to: '2027-02-01', sk: 'Polročné prázdniny', en: 'Mid-term school holiday' },
  { from: '2027-02-22', to: '2027-02-26', sk: 'Jarné prázdniny (Košický kraj)', en: 'Spring holidays (Košice region)' },
  { from: '2027-03-25', to: '2027-03-30', sk: 'Veľkonočné prázdniny', en: 'Easter school holidays' },
  { from: '2027-07-01', to: '2027-08-31', sk: 'Letné prázdniny', en: 'Summer school holidays' },

  // 2027/2028
  { from: '2027-10-28', to: '2027-10-29', sk: 'Jesenné prázdniny', en: 'Autumn school holidays' },
  { from: '2027-12-23', to: '2028-01-07', sk: 'Vianočné prázdniny', en: 'Christmas school holidays' },
  { from: '2028-02-04', to: '2028-02-04', sk: 'Polročné prázdniny', en: 'Mid-term school holiday' },
  { from: '2028-02-21', to: '2028-02-25', sk: 'Jarné prázdniny (Košický kraj)', en: 'Spring holidays (Košice region)' },
  { from: '2028-04-13', to: '2028-04-18', sk: 'Veľkonočné prázdniny', en: 'Easter school holidays' },
  { from: '2028-07-03', to: '2028-09-01', sk: 'Letné prázdniny', en: 'Summer school holidays' },
];

export function getSchoolHoliday(isoDate) {
  for (const r of SCHOOL_HOLIDAY_RANGES) {
    if (isoDate >= r.from && isoDate <= r.to) {
      return { sk: r.sk, en: r.en, from: r.from, to: r.to };
    }
  }
  // Fallback for future years outside explicit list: July 1 – Aug 31 & Dec 23 – Jan 7
  const [, m, d] = isoDate.split('-').map(Number);
  if (m === 7 || m === 8) {
    return { sk: 'Letné prázdniny', en: 'Summer school holidays' };
  }
  if ((m === 12 && d >= 23) || (m === 1 && d <= 7)) {
    return { sk: 'Vianočné prázdniny', en: 'Christmas school holidays' };
  }
  return null;
}

/**
 * Resolves the active MHD Spišská Nová Ves operating regime for any ISO date.
 * Regimes:
 *  - 'workday_school'  (⚒ + 10)
 *  - 'workday_holiday' (⚒ without 10)
 *  - 'saturday'        (⑥)
 *  - 'sunday_holiday'  (†)
 */
export function getDayStatus(isoDate) {
  const dow = getDayOfWeek(isoDate); // 0=Sun, 6=Sat
  const publicHoliday = getPublicHoliday(isoDate);
  const schoolHoliday = getSchoolHoliday(isoDate);
  const [year, month, day] = isoDate.split('-').map(Number);
  const mmdd = `${pad2(month)}-${pad2(day)}`;

  // Special Eurobus timetable date exclusions (24 = Dec 24, 31 = Dec 31, 66 = 26.12 / 1.5 / 8.5)
  const specialExclusions = [];
  if (mmdd === '12-24') specialExclusions.push('no24');
  if (mmdd === '12-31') specialExclusions.push('no31');
  if (mmdd === '12-26' || mmdd === '05-01' || (year !== 2026 && mmdd === '05-08')) {
    specialExclusions.push('no66');
  }

  let regime;
  if (publicHoliday || dow === 0) {
    regime = 'sunday_holiday';
  } else if (dow === 6) {
    regime = 'saturday';
  } else if (schoolHoliday) {
    regime = 'workday_holiday';
  } else {
    regime = 'workday_school';
  }

  return {
    isoDate,
    dow,
    regime,
    publicHoliday,
    schoolHoliday,
    specialExclusions,
    isChristmasEve: mmdd === '12-24',
    isNewYearsEve: mmdd === '12-31',
  };
}
