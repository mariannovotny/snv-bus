/**
 * Official MHD Spišská Nová Ves Timetables — Lines 3 & 12 (ALL STOPS)
 * Operator: eurobus, a.s., DZ Spišská Nová Ves (+421 53 417 31 11)
 * Valid: 13. 12. 2026 – 11. 12. 2027
 * Sources:
 *  - Line 3 PDF:  https://www.eurobus.sk/public/media/0213/810103_1.pdf
 *  - Line 12 PDF: https://www.eurobus.sk/public/media/0213/810112_1.pdf
 *  - Live board:  https://imhd.sk/sn/cestovne-poriadky
 *
 * Local note: "Obuv" is the local/alternative stop name for "Radnica" in the city centre.
 */

export const TIMETABLE_META = {
  validFrom: '2026-12-13',
  validTo: '2027-12-11',
  operator: 'eurobus, a.s. (MHD Spišská Nová Ves)',
  operatorPhone: '+421534173111',
  links: {
    line3Pdf: 'https://www.eurobus.sk/public/media/0213/810103_1.pdf',
    line12Pdf: 'https://www.eurobus.sk/public/media/0213/810112_1.pdf',
    imhdLine3: 'https://imhd.sk/sn/linka/3',
    imhdLine12: 'https://imhd.sk/sn/linka/12',
    eurobusIndex: 'https://www.eurobus.sk/cestovny-poriadok/mhd-spisska-nova-ves',
  },
};

export const STOPS = {
  novHutaTabor: { name: 'Novov. Huta, D. tábor', short: 'D. tábor' },
  novHutaPolovnik: { name: 'Novov. Huta, Poľovník', short: 'Poľovník' },
  novHutaMedvedia: { name: 'Novov. Huta, Medvedia dolka', short: 'Medvedia d.' },
  novHutaReznak: { name: 'Novov. Huta, Režnák', short: 'Režnák' },
  prednaHuta: { name: 'Predná Huta', short: 'Predná Huta' },
  ferNitrianska: { name: 'Ferčekovce, Nitrianska', short: 'Nitrianska' },
  ferKostol: { name: 'Ferčekovce, kostol', short: 'Ferč. kostol' },
  ferPovazska: { name: 'Ferčekovce, Považská', short: 'Považská' },
  ferKarpatska: { name: 'Ferčekovce, Karpatská', short: 'Karpatská' },
  ferGemerska: { name: 'Ferčekovce, Gemerská', short: 'Gemerská' },
  ferTrencianska: { name: 'Ferčekovce, Trenčianska', short: 'Trenčianska' },
  kamennyObrazok: { name: 'Kamenný obrázok', short: 'Kam. obrázok' },
  hasicska: { name: 'Hasičská stanica', short: 'Hasičská st.' },
  domDochodcov: { name: 'Dom dôchodcov', short: 'Dom dôchod.' },
  javorova: { name: 'Javorová ul.', short: 'Javorová' },
  madaras: { name: 'Madaras park-ZOO', short: 'Madaras' },
  zsLipova: { name: 'ZŠ Lipová', short: 'ZŠ Lipová' },
  fUrbanka: { name: 'F. Urbánka', short: 'F. Urbánka' },
  sportovaHala: { name: 'Športová hala', short: 'Šport. hala' },
  zsKozucha: { name: 'ZŠ Ing. Kožucha', short: 'ZŠ Kožucha' },
  msHanulova: { name: 'MŠ Hanulova', short: 'MŠ Hanulova' },
  hanulova36: { name: 'Hanulova č.d.36', short: 'Hanulova 36' },
  sidlVychod: { name: 'Sídlisko Východ', short: 'Sídl. Východ' },
  radnica: { name: 'Radnica (Obuv)', short: 'Radnica (Obuv)' },
  galeria: { name: 'Galéria', short: 'Galéria' },
  stefanikovo: { name: 'Štefánikovo námestie', short: 'Štef. nám.' },
  zelStanica: { name: 'Železničná stanica', short: 'Žel. stanica' },
  autStanica: { name: 'Autobusová stanica', short: 'Aut. stanica' },
};

/**
 * Ordered list of ALL destination stops reachable FROM "Ferčekovce, kostol" (Lines 3 & 12)
 */
export const DEST_STOPS_FROM_KOSTOL = [
  'ferPovazska',
  'ferKarpatska',
  'kamennyObrazok',
  'hasicska',
  'domDochodcov',
  'javorova',
  'madaras',
  'zsLipova',
  'fUrbanka',
  'sportovaHala',
  'zsKozucha',
  'msHanulova',
  'hanulova36',
  'sidlVychod',
  'radnica',
  'stefanikovo',
  'zelStanica',
  'autStanica',
];

/**
 * Ordered boarding stops heading TO Ferčekovce (kostol / Trenčianska):
 *  - cityGroup: from City / Madaras heading towards Ferčekovce
 *  - hutaGroup: from Novoveská Huta heading directly to Ferčekovce, kostol
 */
export const BOARD_STOPS_TO_FERCEKOVCE = {
  cityGroup: [
    'autStanica',
    'zelStanica',
    'stefanikovo',
    'galeria',
    'sidlVychod',
    'madaras',
    'javorova',
    'sportovaHala',
    'zsLipova',
    'domDochodcov',
    'hasicska',
    'kamennyObrazok',
    'ferGemerska',
  ],
  hutaGroup: [
    'novHutaTabor',
    'novHutaPolovnik',
    'novHutaMedvedia',
    'novHutaReznak',
    'prednaHuta',
    'ferNitrianska',
  ],
};

/**
 * Full stop sequence for direction 'opačný smer' (Novov. Huta -> Ferčekovce, kostol -> City -> Aut. stanica)
 */
export const SEQUENCE_INBOUND = [
  'novHutaTabor',
  'novHutaPolovnik',
  'novHutaMedvedia',
  'novHutaReznak',
  'prednaHuta',
  'ferNitrianska',
  'ferKostol',
  'ferPovazska',
  'ferKarpatska',
  'kamennyObrazok',
  'hasicska',
  'domDochodcov',
  'javorova',
  'madaras',
  'zsLipova',
  'fUrbanka',
  'sportovaHala',
  'zsKozucha',
  'msHanulova',
  'hanulova36',
  'sidlVychod',
  'radnica',
  'stefanikovo',
  'zelStanica',
  'autStanica',
];

/**
 * Full stop sequence for direction 'smer Novoveská Huta' (Aut. stanica -> City -> Madaras/Lipová -> Ferčekovce)
 */
export const SEQUENCE_OUTBOUND = [
  'autStanica',
  'zelStanica',
  'stefanikovo',
  'galeria',
  'sidlVychod',
  'madaras',
  'javorova',
  'sportovaHala',
  'zsLipova',
  'domDochodcov',
  'hasicska',
  'kamennyObrazok',
  'ferGemerska',
  'ferKarpatska',
  'ferKostol',
  'ferTrencianska',
];

/**
 * Helper to build compact, error-free stop dictionaries from verified official PDF tables.
 */
function buildStops(keys, vals) {
  const out = {};
  for (let i = 0; i < keys.length; i++) {
    out[keys[i]] = vals[i] || null;
  }
  return out;
}

const L3_IN_KEYS = [
  'novHutaTabor', 'novHutaPolovnik', 'novHutaMedvedia', 'novHutaReznak', 'prednaHuta',
  'ferNitrianska', 'ferKostol', 'ferPovazska', 'ferKarpatska', 'kamennyObrazok',
  'hasicska', 'domDochodcov', 'zsLipova', 'fUrbanka', 'sportovaHala',
  'zsKozucha', 'msHanulova', 'hanulova36', 'sidlVychod', 'radnica',
  'stefanikovo', 'zelStanica', 'autStanica',
];

const L12_IN_KEYS = [
  'novHutaTabor', 'novHutaPolovnik', 'novHutaMedvedia', 'novHutaReznak', 'prednaHuta',
  'ferNitrianska', 'ferKostol', 'ferPovazska', 'ferKarpatska', 'kamennyObrazok',
  'hasicska', 'domDochodcov', 'javorova', 'madaras', 'sidlVychod',
  'radnica', 'stefanikovo', 'zelStanica', 'autStanica',
];

const L3_OUT_KEYS = [
  'autStanica', 'zelStanica', 'stefanikovo', 'galeria', 'sportovaHala',
  'zsLipova', 'domDochodcov', 'hasicska', 'kamennyObrazok', 'ferGemerska',
  'ferKarpatska', 'ferKostol', 'ferTrencianska',
];

const L12_OUT_KEYS = [
  'autStanica', 'zelStanica', 'stefanikovo', 'galeria', 'sidlVychod',
  'madaras', 'javorova', 'domDochodcov', 'hasicska', 'kamennyObrazok',
  'ferGemerska', 'ferTrencianska',
];

/**
 * INBOUND TRIPS (Novoveská Huta -> Ferčekovce, kostol -> Madaras / City / Aut. stanica)
 * Used BOTH for:
 *  - From Ferčekovce, kostol -> ANY stop towards City
 *  - From Novoveská Huta stops -> Ferčekovce, kostol
 */
export const TRIPS_INBOUND = [
  // ---- LINE 3 (810103_1.pdf, opačný smer) ----
  {
    line: 3, tripNo: 8, days: 'workday', excl: [], via: 'ZŠ Lipová · Športová hala', noteKey: 'p17',
    stops: buildStops(L3_IN_KEYS, [
      null, '06:00', '06:01', '06:02', '06:03',
      '06:05', '06:06', '06:07', '06:08', '06:10',
      '06:11', '06:12', '06:14', null, '06:15',
      null, '06:17', '06:18', '06:20', '06:21',
      '06:24', '06:26', '06:27',
    ]),
  },
  {
    line: 3, tripNo: 12, days: 'workday', excl: [], via: 'ZŠ Lipová · Športová hala', noteKey: 'p17',
    stops: buildStops(L3_IN_KEYS, [
      null, '06:43', '06:44', '06:45', '06:46',
      '06:48', '06:49', '06:51', '06:52', '06:54',
      '06:56', '06:57', '06:59', null, '07:00',
      null, '07:02', '07:03', '07:05', '07:06',
      '07:08', '07:10', '07:11',
    ]),
  },
  {
    line: 3, tripNo: 14, days: 'school', excl: [], via: 'ZŠ Lipová · Športová hala', noteKey: 'school_p17',
    stops: buildStops(L3_IN_KEYS, [
      '07:04', '07:09', '07:10', '07:11', '07:12',
      '07:13', '07:15', '07:16', '07:18', '07:20',
      '07:21', '07:22', '07:24', null, '07:26',
      '07:28', '07:29', '07:30', '07:31', '07:33',
      '07:35', '07:37', '07:38',
    ]),
  },
  {
    line: 3, tripNo: 48, days: 'workday', excl: [], via: 'F. Urbánka · Športová hala', noteKey: 'p20',
    stops: buildStops(L3_IN_KEYS, [
      '13:13', '13:15', '13:16', '13:17', '13:18',
      '13:20', '13:21', '13:22', '13:23', '13:24',
      null, null, null, '13:25', '13:26',
      null, '13:28', '13:29', '13:31', '13:33',
      '13:35', '13:37', '13:38',
    ]),
  },
  {
    line: 3, tripNo: 30, days: 'school', excl: [], via: 'F. Urbánka · direct Štefánikovo nám.', noteKey: 'school_skip_radnica',
    stops: buildStops(L3_IN_KEYS, [
      '14:13', '14:15', '14:16', '14:17', '14:18',
      '14:20', '14:21', '14:22', '14:23', '14:24',
      null, null, null, '14:25', null,
      null, null, null, null, null,
      '14:28', '14:30', '14:31',
    ]),
  },
  {
    line: 3, tripNo: 66, days: 'school', excl: [], via: 'F. Urbánka · Športová hala', noteKey: 'school_p20',
    stops: buildStops(L3_IN_KEYS, [
      null, '15:06', '15:07', '15:08', '15:09',
      '15:11', '15:12', '15:13', '15:14', '15:15',
      null, null, null, '15:16', '15:18',
      null, '15:20', '15:21', '15:23', '15:24',
      '15:26', '15:28', '15:29',
    ]),
  },
  {
    line: 3, tripNo: 38, days: 'workday', excl: [], via: 'F. Urbánka · Športová hala', noteKey: 'p20',
    stops: buildStops(L3_IN_KEYS, [
      null, '16:00', '16:01', '16:02', '16:03',
      '16:05', '16:06', '16:07', '16:08', '16:10',
      null, null, null, '16:11', '16:13',
      null, '16:14', '16:15', '16:17', '16:18',
      '16:20', '16:22', '16:23',
    ]),
  },
  {
    line: 3, tripNo: 28, days: 'workday', excl: [], via: 'F. Urbánka · direct Štefánikovo nám.', noteKey: 'skip_radnica',
    stops: buildStops(L3_IN_KEYS, [
      '17:37', '17:40', '17:41', '17:42', '17:43',
      '17:44', '17:45', '17:46', '17:47', '17:48',
      null, null, null, '17:49', null,
      null, null, null, null, null,
      '17:52', '17:54', '17:55',
    ]),
  },
  {
    line: 3, tripNo: 52, days: 'sat_sun', excl: ['no24'], via: 'ZŠ Lipová · Športová hala', noteKey: 'p17_no24',
    stops: buildStops(L3_IN_KEYS, [
      null, '18:05', '18:06', '18:07', '18:08',
      '18:10', '18:11', '18:12', '18:13', '18:14',
      '18:15', '18:17', '18:18', null, '18:19',
      null, '18:20', '18:21', '18:22', '18:23',
      '18:25', '18:27', '18:28',
    ]),
  },
  {
    line: 3, tripNo: 62, days: 'sat_sun', excl: [], via: 'F. Urbánka · direct Štefánikovo nám.', noteKey: 'skip_radnica',
    stops: buildStops(L3_IN_KEYS, [
      null, '18:50', '18:51', '18:52', '18:53',
      '18:54', '18:55', '18:56', '18:57', '18:58',
      null, null, null, '18:59', null,
      null, null, null, null, null,
      '19:02', '19:04', '19:05',
    ]),
  },
  {
    line: 3, tripNo: 46, days: 'workday', excl: ['no31'], via: 'F. Urbánka · direct Štefánikovo nám.', noteKey: 'skip_radnica_no31',
    stops: buildStops(L3_IN_KEYS, [
      null, '22:45', '22:46', '22:47', '22:48',
      '22:49', '22:50', '22:51', '22:52', '22:53',
      null, null, null, '22:54', null,
      null, null, null, null, null,
      '22:57', '22:58', '23:00',
    ]),
  },

  // ---- LINE 12 (810112_1.pdf, opačný smer) ----
  {
    line: 12, tripNo: 36, days: 'workday', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '04:18', '04:19', '04:20', '04:21',
      '04:22', '04:23', '04:24', '04:25', '04:26',
      '04:27', '04:28', '04:30', '04:31', '04:33',
      '04:34', '04:36', '04:38', '04:39',
    ]),
  },
  {
    line: 12, tripNo: 34, days: 'workday', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '05:10', '05:11', '05:12', '05:13',
      '05:15', '05:16', '05:17', '05:18', '05:19',
      '05:21', '05:23', '05:25', '05:26', '05:29',
      '05:30', '05:32', '05:34', '05:35',
    ]),
  },
  {
    line: 12, tripNo: 32, days: 'sat', excl: ['no66'], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: 'no66',
    stops: buildStops(L12_IN_KEYS, [
      null, '06:05', '06:06', '06:07', '06:08',
      '06:09', '06:10', '06:11', '06:12', '06:13',
      '06:14', '06:16', '06:18', '06:20', '06:22',
      '06:23', '06:25', '06:27', '06:28',
    ]),
  },
  {
    line: 12, tripNo: 2, days: 'workday', excl: [], via: 'Madaras park-ZOO · ends Sídl. Východ (→ Line 1)', noteKey: 'p10',
    stops: buildStops(L12_IN_KEYS, [
      null, '06:15', '06:16', '06:17', '06:18',
      '06:20', '06:21', '06:22', '06:23', '06:24',
      '06:26', '06:28', '06:30', '06:31', '06:32',
      null, null, null, null,
    ]),
  },
  {
    line: 12, tripNo: 30, days: 'sat_sun', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '06:34', '06:35', '06:36', '06:37',
      '06:38', '06:39', '06:40', '06:41', '06:42',
      '06:43', '06:45', '06:47', '06:48', '06:50',
      '06:51', '06:53', '06:55', '06:57',
    ]),
  },
  {
    line: 12, tripNo: 8, days: 'sat_sun', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '07:24', '07:25', '07:26', '07:27',
      '07:28', '07:29', '07:30', '07:31', '07:32',
      '07:33', '07:35', '07:37', '07:38', '07:40',
      '07:41', '07:43', '07:45', '07:47',
    ]),
  },
  {
    line: 12, tripNo: 40, days: 'workday', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '07:33', '07:34', '07:35', '07:36',
      '07:38', '07:39', '07:40', '07:41', '07:42',
      '07:44', '07:46', '07:49', '07:50', '07:53',
      '07:54', '07:56', '07:58', '07:59',
    ]),
  },
  {
    line: 12, tripNo: 10, days: 'daily', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '08:33', '08:34', '08:35', '08:36',
      '08:38', '08:39', '08:40', '08:41', '08:42',
      '08:44', '08:46', '08:49', '08:50', '08:53',
      '08:54', '08:56', '08:58', '08:59',
    ]),
  },
  {
    line: 12, tripNo: 12, days: 'sat_sun', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '09:24', '09:25', '09:26', '09:27',
      '09:29', '09:30', '09:31', '09:32', '09:33',
      '09:35', '09:37', '09:39', '09:40', '09:43',
      '09:44', '09:46', '09:48', '09:49',
    ]),
  },
  {
    line: 12, tripNo: 42, days: 'workday', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      '09:24', '09:25', '09:26', '09:27', '09:28',
      '09:30', '09:31', '09:32', '09:33', '09:34',
      '09:36', '09:38', '09:40', '09:41', '09:44',
      '09:45', '09:47', '09:49', '09:50',
    ]),
  },
  {
    line: 12, tripNo: 14, days: 'daily', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '10:33', '10:34', '10:35', '10:36',
      '10:38', '10:39', '10:40', '10:41', '10:42',
      '10:44', '10:46', '10:49', '10:50', '10:53',
      '10:54', '10:56', '10:58', '10:59',
    ]),
  },
  {
    line: 12, tripNo: 16, days: 'sat_sun', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '11:24', '11:25', '11:26', '11:27',
      '11:29', '11:30', '11:31', '11:32', '11:33',
      '11:35', '11:37', '11:39', '11:40', '11:43',
      '11:44', '11:46', '11:48', '11:49',
    ]),
  },
  {
    line: 12, tripNo: 44, days: 'workday', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      '11:24', '11:25', '11:26', '11:27', '11:28',
      '11:30', '11:31', '11:32', '11:33', '11:34',
      '11:36', '11:38', '11:40', '11:41', '11:44',
      '11:45', '11:47', '11:49', '11:50',
    ]),
  },
  {
    line: 12, tripNo: 18, days: 'daily', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '12:33', '12:34', '12:35', '12:36',
      '12:38', '12:39', '12:40', '12:41', '12:42',
      '12:44', '12:46', '12:49', '12:50', '12:53',
      '12:54', '12:56', '12:58', '12:59',
    ]),
  },
  {
    line: 12, tripNo: 20, days: 'sat_sun', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '13:24', '13:25', '13:26', '13:27',
      '13:29', '13:30', '13:31', '13:32', '13:33',
      '13:35', '13:37', '13:39', '13:40', '13:43',
      '13:44', '13:46', '13:48', '13:49',
    ]),
  },
  {
    line: 12, tripNo: 46, days: 'workday', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '13:33', '13:34', '13:35', '13:36',
      '13:38', '13:39', '13:40', '13:41', '13:42',
      '13:44', '13:46', '13:49', '13:50', '13:53',
      '13:54', '13:56', '13:58', '13:59',
    ]),
  },
  {
    line: 12, tripNo: 22, days: 'daily', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '14:33', '14:34', '14:35', '14:36',
      '14:38', '14:39', '14:40', '14:41', '14:42',
      '14:44', '14:46', '14:49', '14:50', '14:53',
      '14:54', '14:56', '14:58', '14:59',
    ]),
  },
  {
    line: 12, tripNo: 56, days: 'workday', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      '14:58', '14:59', '15:00', '15:01', '15:02',
      '15:04', '15:05', '15:06', '15:07', '15:08',
      '15:10', '15:12', '15:14', '15:15', '15:18',
      '15:19', '15:21', '15:23', '15:24',
    ]),
  },
  {
    line: 12, tripNo: 24, days: 'daily', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '15:24', '15:25', '15:26', '15:27',
      '15:29', '15:30', '15:31', '15:32', '15:33',
      '15:35', '15:37', '15:39', '15:40', '15:43',
      '15:44', '15:46', '15:48', '15:49',
    ]),
  },
  {
    line: 12, tripNo: 26, days: 'daily', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '16:33', '16:34', '16:35', '16:36',
      '16:38', '16:39', '16:40', '16:41', '16:42',
      '16:44', '16:46', '16:49', '16:50', '16:53',
      '16:54', '16:56', '16:58', '16:59',
    ]),
  },
  {
    line: 12, tripNo: 28, days: 'daily', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '17:05', '17:06', '17:07', '17:08',
      '17:10', '17:11', '17:12', '17:13', '17:14',
      '17:16', '17:18', '17:20', '17:21', '17:24',
      '17:25', '17:27', '17:29', '17:30',
    ]),
  },
  {
    line: 12, tripNo: 48, days: 'workday', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '18:05', '18:06', '18:07', '18:08',
      '18:10', '18:11', '18:12', '18:13', '18:14',
      '18:16', '18:18', '18:20', '18:21', '18:24',
      '18:25', '18:27', '18:29', '18:30',
    ]),
  },
  {
    line: 12, tripNo: 50, days: 'workday', excl: [], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: null,
    stops: buildStops(L12_IN_KEYS, [
      null, '18:50', '18:51', '18:52', '18:53',
      '18:55', '18:56', '18:57', '18:58', '18:59',
      '19:01', '19:03', '19:05', '19:06', '19:09',
      '19:10', '19:12', '19:14', '19:15',
    ]),
  },
  {
    line: 12, tripNo: 52, days: 'daily', excl: ['no24'], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: 'no24',
    stops: buildStops(L12_IN_KEYS, [
      null, '19:50', '19:51', '19:52', '19:53',
      '19:55', '19:56', '19:57', '19:58', '19:59',
      '20:01', '20:03', '20:05', '20:06', '20:09',
      '20:10', '20:12', '20:14', '20:15',
    ]),
  },
  {
    line: 12, tripNo: 54, days: 'daily', excl: ['no24'], via: 'Madaras park-ZOO · Sídl. Východ', noteKey: 'no24',
    stops: buildStops(L12_IN_KEYS, [
      null, '21:20', '21:21', '21:22', '21:23',
      '21:24', '21:25', '21:26', '21:27', '21:28',
      '21:29', '21:30', '21:32', '21:33', '21:35',
      '21:36', '21:38', '21:39', '21:40',
    ]),
  },
];

/**
 * OUTBOUND TRIPS (Aut. stanica -> City -> Madaras / ZŠ Lipová -> Ferčekovce)
 * Used for: From ANY stop in City / Madaras -> Ferčekovce (Trenčianska or kostol)
 */
export const TRIPS_OUTBOUND = [
  // ---- LINE 3 (810103_1.pdf, smer Novoveská Huta) ----
  {
    line: 3, tripNo: 3, days: 'workday', excl: [], noteKey: 'p20',
    stops: buildStops(L3_OUT_KEYS, [
      '04:08', '04:09', '04:10', null, null,
      null, null, null, '04:12', '04:13',
      null, null, '04:14',
    ]),
  },
  {
    line: 3, tripNo: 29, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L3_OUT_KEYS, [
      '05:55', '05:56', '05:58', '06:00', '06:03',
      '06:05', '06:06', '06:07', '06:08', '06:09',
      null, null, '06:10',
    ]),
  },
  {
    line: 3, tripNo: 45, days: 'workday', excl: [], noteKey: 'stops_kostol',
    stops: buildStops(L3_OUT_KEYS, [
      '12:45', '12:46', '12:49', '12:52', '12:55',
      '12:58', '12:59', '13:00', '13:01', null,
      '13:02', '13:04', null,
    ]),
  },
  {
    line: 3, tripNo: 705, days: 'school', excl: [], noteKey: 'school_stops_kostol',
    stops: buildStops(L3_OUT_KEYS, [
      '13:45', '13:46', '13:49', '13:52', '13:55',
      '13:58', '13:59', '14:00', '14:01', null,
      '14:02', '14:04', null,
    ]),
  },
  {
    line: 3, tripNo: 25, days: 'school', excl: [], noteKey: 'school_only',
    stops: buildStops(L3_OUT_KEYS, [
      '14:45', '14:46', '14:49', '14:51', '14:53',
      '14:55', '14:56', '14:57', '14:58', '14:59',
      null, null, '15:01',
    ]),
  },
  {
    line: 3, tripNo: 35, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L3_OUT_KEYS, [
      '15:35', '15:36', '15:39', '15:41', '15:44',
      '15:46', '15:47', '15:48', '15:49', '15:50',
      null, null, '15:51',
    ]),
  },
  {
    line: 3, tripNo: 55, days: 'sat_sun', excl: [], noteKey: null,
    stops: buildStops(L3_OUT_KEYS, [
      '16:40', '16:41', '16:44', '16:46', '16:48',
      '16:49', '16:50', '16:51', '16:52', '16:53',
      null, null, '16:54',
    ]),
  },
  {
    line: 3, tripNo: 37, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L3_OUT_KEYS, [
      '16:40', '16:41', '16:44', '16:46', '16:49',
      '16:51', '16:52', '16:53', '16:54', '16:55',
      null, null, '16:56',
    ]),
  },

  // ---- LINE 12 (810112_1.pdf, smer Novoveská Huta) ----
  {
    line: 12, tripNo: 29, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '04:40', '04:42', '04:45', '04:47', '04:49',
      '04:51', '04:53', '04:54', '04:55', '04:56',
      '04:57', '04:58',
    ]),
  },
  {
    line: 12, tripNo: 31, days: 'work_sat', excl: ['no66'], noteKey: 'no66',
    stops: buildStops(L12_OUT_KEYS, [
      '05:35', '05:37', '05:40', '05:42', '05:44',
      '05:46', '05:48', '05:49', '05:50', '05:51',
      '05:52', '05:53',
    ]),
  },
  {
    line: 12, tripNo: 25, days: 'sat_sun', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '06:15', '06:17', '06:19', '06:21', '06:23',
      '06:24', '06:25', '06:26', '06:27', '06:28',
      '06:29', '06:30',
    ]),
  },
  {
    line: 12, tripNo: 33, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '06:20', '06:22', '06:25', '06:27', '06:29',
      '06:31', '06:33', '06:34', '06:35', '06:36',
      '06:37', '06:38',
    ]),
  },
  {
    line: 12, tripNo: 35, days: 'school', excl: [], noteKey: 'school_only',
    stops: buildStops(L12_OUT_KEYS, [
      '06:40', '06:41', '06:44', '06:46', '06:48',
      '06:50', '06:52', '06:53', '06:54', '06:55',
      '06:56', '06:57',
    ]),
  },
  {
    line: 12, tripNo: 3, days: 'sat_sun', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '07:00', '07:02', '07:05', '07:07', '07:09',
      '07:11', '07:13', '07:14', '07:16', '07:17',
      '07:18', '07:19',
    ]),
  },
  {
    line: 12, tripNo: 37, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '07:08', '07:10', '07:13', '07:15', '07:17',
      '07:19', '07:21', '07:22', '07:24', '07:25',
      '07:26', '07:27',
    ]),
  },
  {
    line: 12, tripNo: 5, days: 'daily', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '08:08', '08:10', '08:13', '08:15', '08:17',
      '08:19', '08:21', '08:22', '08:24', '08:25',
      '08:26', '08:27',
    ]),
  },
  {
    line: 12, tripNo: 53, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '09:00', '09:01', '09:04', '09:06', '09:08',
      '09:10', '09:12', '09:13', '09:14', '09:16',
      '09:17', '09:18',
    ]),
  },
  {
    line: 12, tripNo: 7, days: 'sat_sun', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '09:00', '09:02', '09:05', '09:07', '09:09',
      '09:11', '09:13', '09:14', '09:16', '09:17',
      '09:18', '09:19',
    ]),
  },
  {
    line: 12, tripNo: 9, days: 'daily', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '10:08', '10:10', '10:13', '10:15', '10:17',
      '10:19', '10:21', '10:22', '10:24', '10:25',
      '10:26', '10:27',
    ]),
  },
  {
    line: 12, tripNo: 55, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '11:00', '11:02', '11:05', '11:07', '11:09',
      '11:11', '11:13', '11:14', '11:15', '11:16',
      '11:17', '11:18',
    ]),
  },
  {
    line: 12, tripNo: 11, days: 'sat_sun', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '11:00', '11:02', '11:05', '11:07', '11:09',
      '11:11', '11:13', '11:14', '11:16', '11:17',
      '11:18', '11:19',
    ]),
  },
  {
    line: 12, tripNo: 13, days: 'daily', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '12:08', '12:10', '12:13', '12:15', '12:17',
      '12:19', '12:21', '12:22', '12:24', '12:25',
      '12:26', '12:27',
    ]),
  },
  {
    line: 12, tripNo: 15, days: 'sat_sun', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '13:00', '13:02', '13:05', '13:07', '13:09',
      '13:11', '13:13', '13:14', '13:16', '13:17',
      '13:18', '13:19',
    ]),
  },
  {
    line: 12, tripNo: 39, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '13:08', '13:10', '13:13', '13:15', '13:17',
      '13:19', '13:21', '13:22', '13:24', '13:25',
      '13:26', '13:27',
    ]),
  },
  {
    line: 12, tripNo: 17, days: 'daily', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '14:08', '14:10', '14:13', '14:15', '14:17',
      '14:19', '14:21', '14:22', '14:24', '14:25',
      '14:26', '14:27',
    ]),
  },
  {
    line: 12, tripNo: 49, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '14:30', '14:31', '14:34', '14:36', '14:38',
      '14:40', '14:42', '14:43', '14:45', '14:46',
      '14:47', '14:48',
    ]),
  },
  {
    line: 12, tripNo: 19, days: 'daily', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '15:00', '15:02', '15:05', '15:07', '15:09',
      '15:11', '15:13', '15:14', '15:16', '15:17',
      '15:18', '15:19',
    ]),
  },
  {
    line: 12, tripNo: 21, days: 'daily', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '16:08', '16:10', '16:13', '16:15', '16:17',
      '16:19', '16:21', '16:22', '16:24', '16:25',
      '16:26', '16:27',
    ]),
  },
  {
    line: 12, tripNo: 51, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '17:08', '17:10', '17:13', '17:15', '17:17',
      '17:19', '17:21', '17:22', '17:23', '17:24',
      '17:25', '17:26',
    ]),
  },
  {
    line: 12, tripNo: 23, days: 'sat_sun', excl: ['no24'], noteKey: 'no24',
    stops: buildStops(L12_OUT_KEYS, [
      '17:08', '17:10', '17:13', '17:15', '17:17',
      '17:19', '17:21', '17:22', '17:24', '17:25',
      '17:26', '17:27',
    ]),
  },
  {
    line: 12, tripNo: 41, days: 'workday', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '17:40', '17:42', '17:45', '17:47', '17:49',
      '17:51', '17:53', '17:54', '17:56', '17:57',
      '17:58', '17:59',
    ]),
  },
  {
    line: 12, tripNo: 27, days: 'daily', excl: [], noteKey: null,
    stops: buildStops(L12_OUT_KEYS, [
      '18:25', '18:27', '18:30', '18:32', '18:34',
      '18:36', '18:38', '18:39', '18:41', '18:42',
      '18:43', '18:44',
    ]),
  },
  {
    line: 12, tripNo: 43, days: 'daily', excl: ['no24'], noteKey: 'no24',
    stops: buildStops(L12_OUT_KEYS, [
      '19:25', '19:27', '19:30', '19:32', '19:34',
      '19:36', '19:38', '19:39', '19:41', '19:42',
      '19:43', '19:44',
    ]),
  },
  {
    line: 12, tripNo: 45, days: 'daily', excl: ['no24'], noteKey: 'no24',
    stops: buildStops(L12_OUT_KEYS, [
      '21:00', '21:02', '21:04', '21:06', '21:07',
      '21:09', '21:11', '21:12', '21:13', '21:14',
      '21:15', '21:16',
    ]),
  },
  {
    line: 12, tripNo: 47, days: 'workday', excl: ['no31'], noteKey: 'no31',
    stops: buildStops(L12_OUT_KEYS, [
      '22:25', '22:27', '22:29', '22:31', '22:32',
      '22:34', '22:36', '22:37', '22:38', '22:39',
      '22:40', '22:41',
    ]),
  },
];

export function timeToMinutes(hhmm) {
  if (!hhmm) return null;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function tripRunsOnStatus(trip, dayStatus) {
  const { regime, specialExclusions } = dayStatus;
  if (trip.excl && trip.excl.some(ex => specialExclusions.includes(ex))) {
    return false;
  }
  switch (trip.days) {
    case 'daily':
      return true;
    case 'workday':
      return regime === 'workday_school' || regime === 'workday_holiday';
    case 'school':
      return regime === 'workday_school';
    case 'sat':
      return regime === 'saturday';
    case 'sat_sun':
      return regime === 'saturday' || regime === 'sunday_holiday';
    case 'work_sat':
      return regime === 'workday_school' || regime === 'workday_holiday' || regime === 'saturday';
    default:
      return false;
  }
}

/**
 * Departures FROM "Ferčekovce, kostol" -> ANY stop (or quick filter):
 *  - 'all'      : all Line 3 & Line 12 departures
 *  - 'city'     : reaches Radnica (Obuv) OR Štefánikovo námestie
 *  - 'railway'  : alias for 'zelStanica'
 *  - any stopId in DEST_STOPS_FROM_KOSTOL (e.g. 'madaras', 'domDochodcov', 'sportovaHala', 'radnica', 'zelStanica', 'autStanica', ...)
 */
export function getDeparturesFromKostol(dayStatus, destFilter = 'all') {
  const targetStopId = destFilter === 'railway' ? 'zelStanica' : destFilter;
  return TRIPS_INBOUND
    .filter(t => tripRunsOnStatus(t, dayStatus))
    .filter(t => {
      if (targetStopId === 'all') return true;
      if (targetStopId === 'city') return Boolean(t.stops.radnica || t.stops.stefanikovo);
      return Boolean(t.stops[targetStopId]);
    })
    .map(t => {
      const dep = t.stops.ferKostol;
      let targetArr = null;
      let targetName = null;
      if (targetStopId === 'city') {
        targetArr = t.stops.radnica || t.stops.stefanikovo;
        targetName = t.stops.radnica ? STOPS.radnica.name : STOPS.stefanikovo.name;
      } else if (targetStopId !== 'all' && STOPS[targetStopId]) {
        targetArr = t.stops[targetStopId];
        targetName = STOPS[targetStopId].name;
      }
      return {
        ...t,
        boardStopId: 'ferKostol',
        boardStopName: STOPS.ferKostol.name,
        dep,
        depMinutes: timeToMinutes(dep),
        targetStopId,
        targetArr,
        targetName,
        seqKind: 'inbound',
      };
    })
    .sort((a, b) => a.depMinutes - b.depMinutes || a.line - b.line);
}

/**
 * Departures FROM ANY stop heading TO Ferčekovce (kostol / Trenčianska):
 *  - If fromStop is in BOARD_STOPS_TO_FERCEKOVCE.hutaGroup -> uses TRIPS_INBOUND arriving directly at Ferčekovce, kostol!
 *  - Otherwise (from City / Madaras stops) -> uses TRIPS_OUTBOUND arriving at Ferčekovce, kostol (if served) or Ferčekovce, Trenčianska!
 */
export function getReturnDepartures(dayStatus, fromStop = 'zelStanica') {
  const isFromHuta = BOARD_STOPS_TO_FERCEKOVCE.hutaGroup.includes(fromStop);
  const sourceTrips = isFromHuta ? TRIPS_INBOUND : TRIPS_OUTBOUND;

  return sourceTrips
    .filter(t => tripRunsOnStatus(t, dayStatus))
    .filter(t => Boolean(t.stops[fromStop]))
    .map(t => {
      const dep = t.stops[fromStop];
      const arrStopId = isFromHuta
        ? 'ferKostol'
        : t.stops.ferKostol
        ? 'ferKostol'
        : 'ferTrencianska';
      const arr = t.stops[arrStopId];
      return {
        ...t,
        boardStopId: fromStop,
        boardStopName: STOPS[fromStop]?.name || fromStop,
        dep,
        depMinutes: timeToMinutes(dep),
        arr,
        arrStopId,
        arrStop: STOPS[arrStopId].name,
        seqKind: isFromHuta ? 'inbound' : 'outbound',
      };
    })
    .sort((a, b) => a.depMinutes - b.depMinutes || a.line - b.line);
}

/**
 * Local Taxis in Spišská Nová Ves — sorted from CHEAPEST to MOST EXPENSIVE
 * based on published tariffs (altaxi.eu, citytaxisnv.sk, okaytaxi.sk, abctaxi.eu, ack-taxi.sk, spisskanovaves.eu).
 * `priceRank` orders cheapest published fares first, followed by services with price on request.
 */
export const LOCAL_TAXIS = [
  {
    id: 'al',
    name: 'AL TAXI',
    nonstop: false,
    priceRank: 1,
    minFareEur: 2.0,
    priceBadgeEn: 'from 2.00 € · 1.00 €/km',
    priceBadgeSk: 'od 2,00 € · 1,00 €/km',
    noteSk: 'Štart 0,40 € · mimo mesta 0,80 €/km · najnižšie minimálne jazdné',
    noteEn: 'Start 0.40 € · outside town 0.80 €/km · lowest minimum fare',
    phones: [
      { display: '0910 994 666', tel: '+421910994666', label: 'Mobil' },
      { display: '053 44 999 99', tel: '+421534499999', label: 'Pevná / Landline' },
      { display: '0903 101 415', tel: '+421903101415', label: 'Telekom' },
      { display: '0907 500 646', tel: '+421907500646', label: 'Mobil 2' },
    ],
  },
  {
    id: 'city',
    name: 'CITY TAXI SNV',
    nonstop: true,
    priceRank: 2,
    minFareEur: 2.5,
    priceBadgeEn: 'from 2.50 € · 0.95 €/km',
    priceBadgeSk: 'od 2,50 € · 0,95 €/km',
    noteSk: 'Nonstop 24/7 · štart 0,50 € · platba kartou',
    noteEn: '24/7 nonstop · start 0.50 € · card accepted',
    phones: [
      { display: '0915 759 459', tel: '+421915759459', label: 'Orange' },
      { display: '0903 759 459', tel: '+421903759459', label: 'Telekom' },
      { display: '0948 759 459', tel: '+421948759459', label: 'O2' },
    ],
  },
  {
    id: 'okay',
    name: 'OKAY TAXI',
    nonstop: true,
    priceRank: 3,
    minFareEur: 3.5,
    priceBadgeEn: '3.50 € Ferčekovce · 0.90 €/km',
    priceBadgeSk: '3,50 € Ferčekovce · 0,90 €/km',
    noteSk: 'Nonstop 24/7 · zverejnená cena do Ferčekoviec 3,50 € · aj dodávka',
    noteEn: '24/7 nonstop · published Ferčekovce fare 3.50 € · van available',
    phones: [
      { display: '0948 321 300', tel: '+421948321300', label: 'Nonstop 1' },
      { display: '0948 321 400', tel: '+421948321400', label: 'Nonstop 2' },
      { display: '0948 321 500', tel: '+421948321500', label: 'Nonstop 3' },
      { display: '0951 384 951', tel: '+421951384951', label: 'Dodávka / Van' },
    ],
  },
  {
    id: 'abc',
    name: 'ABC TAXI',
    nonstop: true,
    priceRank: 4,
    minFareEur: 3.0,
    priceBadgeEn: 'from 3.00 € · 1.00 €/km',
    priceBadgeSk: 'od 3,00 € · 1,00 €/km',
    noteSk: 'Nonstop 24/7 · štart 0,50 € · noc +1 € · čakanie 15 €/h',
    noteEn: '24/7 nonstop · start 0.50 € · night +1 € · waiting 15 €/h',
    phones: [
      { display: '0905 433 333', tel: '+421905433333', label: 'Orange' },
      { display: '0903 433 333', tel: '+421903433333', label: 'Telekom' },
      { display: '0948 433 333', tel: '+421948433333', label: 'O2' },
      { display: '053 443 33 33', tel: '+421534433333', label: 'Pevná / Landline' },
    ],
  },
  {
    id: 'ack',
    name: 'ACK TAXI',
    nonstop: false,
    priceRank: 5,
    minFareEur: 3.0,
    priceBadgeEn: 'from 3.00 € · 1.00–2.00 €/km',
    priceBadgeSk: 'od 3,00 € · 1,00–2,00 €/km',
    noteSk: 'Štart 0,50 € · čakanie 18 €/h · 2. sadzba 2,00 €/km',
    noteEn: 'Start 0.50 € · waiting 18 €/h · tariff 2: 2.00 €/km',
    phones: [
      { display: '0910 950 559', tel: '+421910950559', label: 'Mobil 1' },
      { display: '0948 950 559', tel: '+421948950559', label: 'Mobil 2' },
    ],
  },
  {
    id: 'albert',
    name: 'ALBERT TAXI',
    nonstop: false,
    priceRank: 6,
    minFareEur: null,
    priceBadgeEn: 'Price on call',
    priceBadgeSk: 'Cena telefonicky',
    noteSk: 'Lokálna taxislužba SNV · cenu oznámi dispečing',
    noteEn: 'Local SNV taxi · ask dispatch for fare',
    phones: [
      { display: '0903 411 111', tel: '+421903411111', label: 'Telekom' },
      { display: '0905 411 111', tel: '+421905411111', label: 'Orange' },
    ],
  },
  {
    id: 'alfa',
    name: 'ALFA TAXI',
    nonstop: false,
    priceRank: 7,
    minFareEur: null,
    priceBadgeEn: 'Price on call',
    priceBadgeSk: 'Cena telefonicky',
    noteSk: 'Lokálna taxislužba SNV · cenu oznámi dispečing',
    noteEn: 'Local SNV taxi · ask dispatch for fare',
    phones: [
      { display: '0903 666 444', tel: '+421903666444', label: 'Telekom' },
      { display: '0911 968 666', tel: '+421911968666', label: 'Mobil' },
    ],
  },
  {
    id: 'euro',
    name: 'EURO TAXI',
    nonstop: false,
    priceRank: 8,
    minFareEur: null,
    priceBadgeEn: 'Price on call',
    priceBadgeSk: 'Cena telefonicky',
    noteSk: 'Lokálna taxislužba SNV · cenu oznámi dispečing',
    noteEn: 'Local SNV taxi · ask dispatch for fare',
    phones: [
      { display: '0907 435 180', tel: '+421907435180', label: 'Mobil 1' },
      { display: '0948 004 060', tel: '+421948004060', label: 'Mobil 2' },
    ],
  },
  {
    id: 'radio',
    name: 'RÁDIO TAXI',
    nonstop: false,
    priceRank: 9,
    minFareEur: null,
    priceBadgeEn: 'Price on call',
    priceBadgeSk: 'Cena telefonicky',
    noteSk: 'Lokálna taxislužba SNV · cenu oznámi dispečing',
    noteEn: 'Local SNV taxi · ask dispatch for fare',
    phones: [
      { display: '0903 117 710', tel: '+421903117710', label: 'Mobil 1' },
      { display: '0907 211 507', tel: '+421907211507', label: 'Mobil 2' },
    ],
  },
];
