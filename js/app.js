import {
  getSlovakiaNow,
  getDayStatus,
  addDaysIso,
} from './calendar.js';
import {
  TIMETABLE_META,
  STOPS,
  DEST_STOPS_FROM_KOSTOL,
  BOARD_STOPS_TO_FERCEKOVCE,
  SEQUENCE_INBOUND,
  SEQUENCE_OUTBOUND,
  getDeparturesFromKostol,
  getReturnDepartures,
  timeToMinutes,
  LOCAL_TAXIS,
} from './data.js';

const I18N = {
  en: {
    today: 'Today',
    tomorrow: 'Tomorrow',
    fromKostolSub: 'To any stop',
    returnTitle: '→ To Ferčekovce',
    returnSub: 'From any stop',
    navDepartures: 'Next Bus',
    navSchedule: 'Full Table',
    navTaxi: 'Taxi',
    nextBusKicker: 'Next departure',
    firstBusKicker: 'First departure',
    now: 'Now!',
    inMin: (m) => `in ${m} min`,
    inHrMin: (h, m) => (m > 0 ? `in ${h}h ${m}m` : `in ${h}h`),
    laterHeading: 'Later departures',
    allHeading: 'All departures',
    tomorrowFirst: 'First buses tomorrow',
    noMoreToday: 'No more buses today',
    noMoreSub: 'Check tomorrow’s first buses below or call a local 24/7 taxi.',
    callTaxiCta: '🚕 Call a Local Taxi',
    noMatch: 'No buses serve this stop on this day.',
    regimes: {
      workday_school: 'Workday · School day',
      workday_holiday: 'Workday · School holidays',
      saturday: 'Saturday schedule',
      sunday_holiday: 'Sunday / Holiday schedule',
    },
    regimeTabs: {
      workday_school: 'School day\n⚒ 10',
      workday_holiday: 'School hol.\n⚒',
      saturday: 'Saturday\n⑥',
      sunday_holiday: 'Sun / Hol.\n†',
    },
    filtersToCity: [
      { id: 'all', label: 'All (3 & 12)' },
      { id: 'madaras', label: 'Madaras' },
      { id: 'city', label: 'City · Obuv' },
      { id: 'zelStanica', label: 'Railway St.' },
    ],
    filtersReturn: [
      { id: 'zelStanica', label: 'Railway St.' },
      { id: 'stefanikovo', label: 'Štefánikovo nám.' },
      { id: 'madaras', label: 'Madaras' },
      { id: 'novHutaPolovnik', label: 'Novov. Huta' },
    ],
    toStopLabel: 'To stop:',
    fromStopLabel: 'From stop:',
    allStopsOption: 'All stops (Line 3 & 12)',
    cityGroupLabel: 'From City & Madaras → Ferčekovce',
    hutaGroupLabel: 'From Novoveská Huta → Ferčekovce, kostol',
    departureLabel: 'Departure',
    arrivalLabel: 'Arrival',
    hintMadaras: 'Only Bus 12 stops directly at Madaras park-ZOO (~10–11 min). Bus 3 goes via ZŠ Lipová instead.',
    hintCity: '“Obuv” is the local name for Radnica stop (1 min before Štefánikovo nám.). Express Line 3 trips skip Radnica and stop at Štefánikovo nám.',
    hintReturnCity: 'Most return buses from City/Madaras drop off at Ferčekovce, Trenčianska (short walk to kostol). Bus 3 at 12:46 & 13:46 (school) stops directly at Ferčekovce, kostol.',
    hintReturnHuta: 'All buses from Novoveská Huta stop directly at Ferčekovce, kostol.',
    notes: {
      p17: 'Line 3 via ZŠ Lipová & Športová hala',
      p20: 'Line 3 via F. Urbánka (skips sídl. Tarča)',
      school_p17: 'School days only · via ZŠ Lipová',
      school_p20: 'School days only · via F. Urbánka',
      school_skip_radnica: 'School days only · Express: skips Radnica (Obuv), stops at Štefánikovo nám.',
      skip_radnica: 'Express: skips Radnica (Obuv), stops at Štefánikovo nám.',
      skip_radnica_no31: 'Express: skips Radnica (Obuv) · Does not run on 31 Dec',
      p17_no24: 'Via ZŠ Lipová · Does not run on 24 Dec',
      p10: 'Ends at Sídl. Východ (06:32) → continues as Line 1 to Hospital. Does NOT go to Obuv / Railway St.',
      no24: 'Does not run on 24 Dec (Christmas Eve)',
      no31: 'Does not run on 31 Dec (New Year’s Eve)',
      no66: 'Does not run on 26 Dec, 1 May, 8 May',
      stops_kostol: 'Stops directly at Ferčekovce, kostol!',
      school_stops_kostol: 'School days only · Stops directly at Ferčekovce, kostol!',
      school_only: 'School days only',
    },
    freshTitle: 'Fresh Eurobus MHD Spišská Nová Ves Timetables',
    freshMeta: 'Valid 13.12.2026 – 11.12.2027 · Košický kraj school calendar built in.',
    unofficialNote: 'Unofficial, non-commercial commuter app. Not affiliated with eurobus, a.s. or listed taxi services. Always verify critical connections with official sources.',
    expiredBanner: 'Timetable validity (11.12.2027) has passed — check eurobus.sk for the latest schedule.',
    pickupLabel: 'Your pickup stop',
    copyBtn: 'Copy',
    copied: 'Address copied!',
    taxiNonstop: 'Cheapest → Most Expensive',
    taxiOrderSub: 'Tap phone to call',
    taxiOther: 'Other Local Taxis (Price on Call)',
    taxiPriceNote: 'Sorted by published SNV city/Ferčekovce fares. Night (22:00–05:00) and holiday surcharges may apply.',
    standsTitle: 'Main Taxi Stands in Spišská Nová Ves',
    stands: [
      'Železničná stanica (Railway Station · J. Fabiniho)',
      'Hlavná pošta (Štefánikovo námestie)',
      'Autobusová stanica (Bus Station · Chrapčiakova)',
    ],
    legendHtml:
      '<strong>Legend:</strong> <span class="line-pill line-pill--12">12</span> via Madaras park-ZOO &amp; Radnica (Obuv) · ' +
      '<span class="line-pill line-pill--3">3</span> via ZŠ Lipová / F. Urbánka · ' +
      'Tap any time to see every stop along the route.',
    sdirToCity: 'From Ferčekovce, kostol',
    sdirToHome: 'To Ferčekovce',
    minUnit: 'min',
    lineLabel: (l) => `Bus ${l}`,
    tripNoLabel: (n) => `Trip #${n}`,
    boardingSub: 'Boarding stop',
    destSub: 'Selected destination',
    exclusionsBanner: {
      eve24: 'Christmas Eve (24.12.): evening buses marked [24] do not run.',
      eve31: 'New Year’s Eve (31.12.): late night buses marked [31] do not run.',
    },
    fontLabels: {
      normal: 'Text size: Standard',
      large: 'Text size: Large',
      xl: 'Text size: Extra Large',
    },
  },
  sk: {
    today: 'Dnes',
    tomorrow: 'Zajtra',
    fromKostolSub: 'Na ľubovoľnú zastávku',
    returnTitle: '→ Do Ferčekoviec',
    returnSub: 'Z ľubovoľnej zastávky',
    navDepartures: 'Odchody',
    navSchedule: 'Por. celý',
    navTaxi: 'Taxi',
    nextBusKicker: 'Najbližší spoj',
    firstBusKicker: 'Prvý spoj dňa',
    now: 'Teraz!',
    inMin: (m) => `o ${m} min`,
    inHrMin: (h, m) => (m > 0 ? `o ${h} h ${m} min` : `o ${h} h`),
    laterHeading: 'Ďalšie odchody',
    allHeading: 'Všetky odchody',
    tomorrowFirst: 'Prvé spoje zajtra',
    noMoreToday: 'Dnes už ďalšie spoje nejdú',
    noMoreSub: 'Nižšie nájdete prvé ranné spoje zajtra, alebo zavolajte nonstop taxi.',
    callTaxiCta: '🚕 Zavolať miestne Taxi',
    noMatch: 'Na túto zastávku v tento deň nepremáva žiadny spoj.',
    regimes: {
      workday_school: 'Pracovný deň · Školský rok',
      workday_holiday: 'Pracovný deň · Prázdniny',
      saturday: 'Sobota',
      sunday_holiday: 'Nedeľa / Sviatok',
    },
    regimeTabs: {
      workday_school: 'Škola\n⚒ 10',
      workday_holiday: 'Prázdniny\n⚒',
      saturday: 'Sobota\n⑥',
      sunday_holiday: 'Ne / Sv.\n†',
    },
    filtersToCity: [
      { id: 'all', label: 'Všetky (3 a 12)' },
      { id: 'madaras', label: 'Madaras' },
      { id: 'city', label: 'Centrum · Obuv' },
      { id: 'zelStanica', label: 'Žel. stanica' },
    ],
    filtersReturn: [
      { id: 'zelStanica', label: 'Žel. stanica' },
      { id: 'stefanikovo', label: 'Štefánikovo nám.' },
      { id: 'madaras', label: 'Madaras' },
      { id: 'novHutaPolovnik', label: 'Novov. Huta' },
    ],
    toStopLabel: 'Na zastávku:',
    fromStopLabel: 'Zo zastávky:',
    allStopsOption: 'Všetky zastávky (linky 3 a 12)',
    cityGroupLabel: 'Z centra a Madarasu → Ferčekovce',
    hutaGroupLabel: 'Z Novoveskej Huty → Ferčekovce, kostol',
    departureLabel: 'Odchod',
    arrivalLabel: 'Príchod',
    hintMadaras: 'Priamo k Madaras park-ZOO chodí len linka 12 (~10–11 min). Linka 3 ide cez ZŠ Lipová.',
    hintCity: '„Obuv“ zodpovedá zastávke Radnica (1 min pred Štefánikovým nám.). Rýchle spoje linky 3 Radnicu vynechávajú a stoja až na Štefánikovom nám.',
    hintReturnCity: 'Väčšina spojov z mesta stojí na Ferčekovce, Trenčianska (kúsok od kostola). Priamo na Ferčekovce, kostol stojí len linka 3 o 12:46 a 13:46 (školské dni).',
    hintReturnHuta: 'Všetky spoje z Novoveskej Huty zastavujú priamo na zastávke Ferčekovce, kostol.',
    notes: {
      p17: 'Linka 3 cez ZŠ Lipová a Športovú halu',
      p20: 'Linka 3 cez F. Urbánka (nepremáva cez sídl. Tarča)',
      school_p17: 'Len školské dni · cez ZŠ Lipová',
      school_p20: 'Len školské dni · cez F. Urbánka',
      school_skip_radnica: 'Len školské dni · Vynecháva Radnicu (Obuv), stojí na Štefánikovom nám.',
      skip_radnica: 'Vynecháva Radnicu (Obuv), stojí na Štefánikovom nám.',
      skip_radnica_no31: 'Vynecháva Radnicu (Obuv) · Nepremáva 31.12.',
      p17_no24: 'Cez ZŠ Lipová · Nepremáva 24.12.',
      p10: 'Končí na Sídl. Východ (06:32) → pokračuje ako linka 1 do Nemocnice. Nejde na Obuv / Stanicu.',
      no24: 'Nepremáva 24.12. (Štedrý deň)',
      no31: 'Nepremáva 31.12. (Silvester)',
      no66: 'Nepremáva 26.12., 1.5., 8.5.',
      stops_kostol: 'Zastavuje priamo na Ferčekovce, kostol!',
      school_stops_kostol: 'Len školské dni · Zastavuje priamo na Ferčekovce, kostol!',
      school_only: 'Len počas školského vyučovania',
    },
    freshTitle: 'Aktuálny cestovný poriadok Eurobus MHD SNV',
    freshMeta: 'Platí 13.12.2026 – 11.12.2027 · Zahŕňa sviatky SR a prázdniny Košického kraja.',
    unofficialNote: 'Neoficiálna nekomerčná aplikácia. Nie je prepojená s eurobus, a.s. ani s uvedenými taxislužbami. Dôležité spoje si vždy overte v oficiálnych zdrojoch.',
    expiredBanner: 'Platnosť cestovného poriadku (11.12.2027) skončila — skontrolujte aktuálny poriadok na eurobus.sk.',
    pickupLabel: 'Vaša zastávka pre vyzdvihnutie',
    copyBtn: 'Kopírovať',
    copied: 'Adresa skopírovaná!',
    taxiNonstop: 'Od najlacnejšieho po najdrahšie',
    taxiOrderSub: 'Kliknite na číslo',
    taxiOther: 'Ďalšie taxislužby (cena telefonicky)',
    taxiPriceNote: 'Zoradené podľa zverejnených cenníkov v SNV / do Ferčekoviec. V noci (22:00–05:00) a cez sviatky môže platiť príplatok.',
    standsTitle: 'Hlavné stanovištia taxíkov v SNV',
    stands: [
      'Železničná stanica (ul. J. Fabiniho)',
      'Hlavná pošta (Štefánikovo námestie)',
      'Autobusová stanica (Chrapčiakova ul.)',
    ],
    legendHtml:
      '<strong>Legenda:</strong> <span class="line-pill line-pill--12">12</span> cez Madaras park-ZOO a Radnicu (Obuv) · ' +
      '<span class="line-pill line-pill--3">3</span> cez ZŠ Lipová / F. Urbánka · ' +
      'Kliknutím na čas zobrazíte všetky zastávky spoja.',
    sdirToCity: 'Z Ferčekovce, kostol',
    sdirToHome: 'Do Ferčekoviec',
    minUnit: 'min',
    lineLabel: (l) => `Linka ${l}`,
    tripNoLabel: (n) => `Spoj č. ${n}`,
    boardingSub: 'Nástupná zastávka',
    destSub: 'Vybraný cieľ',
    exclusionsBanner: {
      eve24: 'Štedrý deň (24.12.): večerné spoje s poznámkou [24] nepremávajú.',
      eve31: 'Silvester (31.12.): nočné spoje s poznámkou [31] nepremávajú.',
    },
    fontLabels: {
      normal: 'Veľkosť písma: Štandardné',
      large: 'Veľkosť písma: Veľké',
      xl: 'Veľkosť písma: Extra veľké',
    },
  },
};

const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_SK = ['Ne', 'Po', 'Ut', 'St', 'Št', 'Pi', 'So'];

const state = {
  lang: localStorage.getItem('snv_lang') || 'en',
  theme: localStorage.getItem('snv_theme') || 'auto',
  fontSize: localStorage.getItem('snv_font_size') || 'large', // 'normal' | 'large' | 'xl'
  activeTab: 'departures',
  direction: 'to_city', // 'to_city' (from Ferčekovce, kostol -> any stop) | 'to_fercekovce' (any stop -> Ferčekovce)
  destFilter: 'all', // 'all' | 'city' | any stopId in DEST_STOPS_FROM_KOSTOL
  returnStop: 'zelStanica', // any stopId in BOARD_STOPS_TO_FERCEKOVCE
  datePreset: 'today',
  customIsoDate: null,
  schedDir: 'to_city',
  schedDest: 'all',
  schedReturnStop: 'zelStanica',
  schedRegime: null,
  favTaxis: JSON.parse(localStorage.getItem('snv_fav_taxis') || '[]'),
};

function t() {
  return I18N[state.lang];
}

function formatDateNice(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const dayName = state.lang === 'sk' ? DAYS_SK[dow] : DAYS_EN[dow];
  return `${dayName} ${d}.${m}.${y}`;
}

function getSelectedIsoDate(now) {
  if (state.datePreset === 'tomorrow') return addDaysIso(now.isoDate, 1);
  if (state.datePreset === 'custom' && state.customIsoDate) return state.customIsoDate;
  return now.isoDate;
}

function formatRelative(diffMin) {
  if (diffMin <= 0) return t().now;
  if (diffMin < 60) return t().inMin(diffMin);
  const h = Math.floor(diffMin / 60);
  const m = diffMin % 60;
  return t().inHrMin(h, m);
}

function diffMinutes(startHHMM, endHHMM) {
  const a = timeToMinutes(startHHMM);
  const b = timeToMinutes(endHHMM);
  if (a == null || b == null) return null;
  return b - a;
}

function applyFontSize() {
  if (state.fontSize === 'normal') {
    document.documentElement.removeAttribute('data-font');
  } else {
    document.documentElement.setAttribute('data-font', state.fontSize);
  }
  const btn = document.getElementById('font-toggle');
  if (btn) {
    btn.textContent = state.fontSize === 'xl' ? 'A++' : state.fontSize === 'large' ? 'A+' : 'A';
  }
}

function applyTheme() {
  if (state.theme === 'auto') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', state.theme);
  }
  const btn = document.getElementById('theme-toggle');
  const darkNow =
    state.theme === 'dark' ||
    (state.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  btn.textContent = darkNow ? '☀' : '☾';
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 2200);
}

function populateStopSelect(selectEl, dir, currentVal) {
  if (dir === 'to_city') {
    const opts = [
      `<option value="all">${t().allStopsOption}</option>`,
      `<option value="city">${state.lang === 'sk' ? 'Centrum · Radnica (Obuv) / Štef. nám.' : 'City · Radnica (Obuv) / Štef. nám.'}</option>`,
      ...DEST_STOPS_FROM_KOSTOL.map((id) => `<option value="${id}">${STOPS[id].name}</option>`),
    ];
    selectEl.innerHTML = opts.join('');
    selectEl.value = currentVal;
  } else {
    selectEl.innerHTML = `
      <optgroup label="${t().cityGroupLabel}">
        ${BOARD_STOPS_TO_FERCEKOVCE.cityGroup.map((id) => `<option value="${id}">${STOPS[id].name}</option>`).join('')}
      </optgroup>
      <optgroup label="${t().hutaGroupLabel}">
        ${BOARD_STOPS_TO_FERCEKOVCE.hutaGroup.map((id) => `<option value="${id}">${STOPS[id].name}</option>`).join('')}
      </optgroup>
    `;
    selectEl.value = currentVal;
  }
}

function renderHeader(now, dayStatus) {
  const pad = (n) => String(n).padStart(2, '0');
  document.getElementById('live-clock').textContent =
    `${pad(now.hour)}:${pad(now.minute)} · Spišská Nová Ves`;
  document.getElementById('lang-toggle').textContent = state.lang === 'en' ? 'SK' : 'EN';
  document.getElementById('btn-today').textContent = t().today;
  document.getElementById('btn-tomorrow').textContent = t().tomorrow;
  document.getElementById('dir-to-city-sub').textContent = t().fromKostolSub;
  document.getElementById('dir-to-home').querySelector('.seg-main').textContent = t().returnTitle;
  document.getElementById('dir-to-home-sub').textContent = t().returnSub;
  document.getElementById('nav-label-departures').textContent = t().navDepartures;
  document.getElementById('nav-label-schedule').textContent = t().navSchedule;
  document.getElementById('nav-label-taxi').textContent = t().navTaxi;
  document.getElementById('sdir-to-city').textContent = t().sdirToCity;
  document.getElementById('sdir-to-home').textContent = t().sdirToHome;

  const dot = document.getElementById('regime-dot');
  dot.className = `regime-dot regime-dot--${dayStatus.regime}`;
  document.getElementById('regime-label').textContent = t().regimes[dayStatus.regime];

  const subParts = [formatDateNice(dayStatus.isoDate)];
  if (dayStatus.publicHoliday) {
    subParts.push(dayStatus.publicHoliday[state.lang]);
  } else if (dayStatus.schoolHoliday && (dayStatus.regime === 'workday_holiday' || dayStatus.regime === 'saturday' || dayStatus.regime === 'sunday_holiday')) {
    subParts.push(dayStatus.schoolHoliday[state.lang]);
  }
  document.getElementById('regime-sub').textContent = subParts.join(' · ');

  document.querySelectorAll('.date-chip').forEach((b) => {
    b.classList.toggle('active', b.dataset.datePreset === state.datePreset);
  });
  document.getElementById('date-input').value = dayStatus.isoDate;
}

function renderFilterRow() {
  const row = document.getElementById('filter-row');
  const items = state.direction === 'to_city' ? t().filtersToCity : t().filtersReturn;
  const activeId = state.direction === 'to_city' ? state.destFilter : state.returnStop;

  row.innerHTML = items
    .map(
      (item) =>
        `<button type="button" class="filter-chip ${item.id === activeId ? 'active' : ''}" data-filter="${item.id}">${item.label}</button>`
    )
    .join('');

  row.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.direction === 'to_city') {
        state.destFilter = btn.dataset.filter;
      } else {
        state.returnStop = btn.dataset.filter;
      }
      renderAll();
    });
  });

  // Sync any-stop selector dropdown
  document.getElementById('stop-select-label').textContent =
    state.direction === 'to_city' ? t().toStopLabel : t().fromStopLabel;
  populateStopSelect(document.getElementById('stop-select'), state.direction, activeId);

  document.getElementById('dir-to-city').classList.toggle('active', state.direction === 'to_city');
  document.getElementById('dir-to-home').classList.toggle('active', state.direction === 'to_fercekovce');
}

function renderRouteHint(dayStatus) {
  const el = document.getElementById('route-hint');
  const hints = [];
  if (dayStatus.isoDate > TIMETABLE_META.validTo) hints.push(t().expiredBanner);
  if (dayStatus.isChristmasEve) hints.push(t().exclusionsBanner.eve24);
  if (dayStatus.isNewYearsEve) hints.push(t().exclusionsBanner.eve31);

  if (state.direction === 'to_city') {
    if (state.destFilter === 'madaras') hints.push(t().hintMadaras);
    if (state.destFilter === 'city' || state.destFilter === 'radnica') hints.push(t().hintCity);
  } else {
    const isHuta = BOARD_STOPS_TO_FERCEKOVCE.hutaGroup.includes(state.returnStop);
    hints.push(isHuta ? t().hintReturnHuta : t().hintReturnCity);
  }

  if (hints.length === 0) {
    el.classList.add('hidden');
  } else {
    el.textContent = hints.join(' ');
    el.classList.remove('hidden');
  }
}

function isCustomDest(destFilter) {
  return destFilter !== 'all' && destFilter !== 'madaras' && destFilter !== 'city' && destFilter !== 'zelStanica';
}

function buildHeroCard(trip, isToday, nowMin) {
  const diff = isToday ? trip.depMinutes - nowMin : null;
  const isUrgent = diff !== null && diff <= 5;
  const badgeText = isToday ? formatRelative(diff) : t().firstBusKicker;
  const kickerText = isToday ? t().nextBusKicker : t().firstBusKicker;
  const noteText = trip.noteKey ? t().notes[trip.noteKey] : null;

  let arrivalsHtml = '';
  if (state.direction === 'to_city') {
    if (isCustomDest(state.destFilter) && trip.targetArr) {
      const dur = diffMinutes(trip.dep, trip.targetArr);
      arrivalsHtml = `
        <div class="arrivals-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
          <div class="arr-box">
            <div class="arr-stop">Ferčekovce, kostol</div>
            <div class="arr-time">${trip.dep}</div>
            <div class="arr-dur">${t().departureLabel}</div>
          </div>
          <div class="arr-box arr-box--highlight">
            <div class="arr-stop">${trip.targetName}</div>
            <div class="arr-time">${trip.targetArr}</div>
            <div class="arr-dur">${dur != null ? `${dur} ${t().minUnit}` : ''}</div>
          </div>
        </div>
      `;
    } else {
      const s = trip.stops;
      const madDur = diffMinutes(trip.dep, s.madaras);
      const cityTime = s.radnica || s.stefanikovo;
      const cityLabel = s.radnica ? 'Radnica (Obuv)' : 'Štefánikovo nám.';
      const cityDur = diffMinutes(trip.dep, cityTime);
      const railDur = diffMinutes(trip.dep, s.zelStanica);

      arrivalsHtml = `
        <div class="arrivals-grid">
          <div class="arr-box ${state.destFilter === 'madaras' ? 'arr-box--highlight' : ''} ${!s.madaras ? 'arr-box--dim' : ''}">
            <div class="arr-stop">Madaras</div>
            <div class="arr-time">${s.madaras || '—'}</div>
            <div class="arr-dur">${madDur != null ? `${madDur} ${t().minUnit}` : 'via Lipová'}</div>
          </div>
          <div class="arr-box ${state.destFilter === 'city' ? 'arr-box--highlight' : ''} ${!cityTime ? 'arr-box--dim' : ''}">
            <div class="arr-stop">${cityLabel}</div>
            <div class="arr-time">${cityTime || '—'}</div>
            <div class="arr-dur">${cityDur != null ? `${cityDur} ${t().minUnit}` : '—'}</div>
          </div>
          <div class="arr-box ${state.destFilter === 'zelStanica' ? 'arr-box--highlight' : ''} ${!s.zelStanica ? 'arr-box--dim' : ''}">
            <div class="arr-stop">Žel. stanica</div>
            <div class="arr-time">${s.zelStanica || '—'}</div>
            <div class="arr-dur">${railDur != null ? `${railDur} ${t().minUnit}` : '—'}</div>
          </div>
        </div>
      `;
    }
  } else {
    const dur = diffMinutes(trip.dep, trip.arr);
    arrivalsHtml = `
      <div class="arrivals-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
        <div class="arr-box">
          <div class="arr-stop">${trip.boardStopName}</div>
          <div class="arr-time">${trip.dep}</div>
          <div class="arr-dur">${t().departureLabel}</div>
        </div>
        <div class="arr-box arr-box--highlight">
          <div class="arr-stop">${trip.arrStop}</div>
          <div class="arr-time">${trip.arr}</div>
          <div class="arr-dur">${dur != null ? `${dur} ${t().minUnit}` : ''}</div>
        </div>
      </div>
    `;
  }

  return `
    <article class="hero-card hero-card--line-${trip.line}" data-trip-idx="0" role="button" tabindex="0">
      <div class="hero-top">
        <span class="hero-kicker">${kickerText}</span>
        <span class="countdown-pill ${isUrgent ? 'countdown-pill--urgent' : ''}">${badgeText}</span>
      </div>
      <div class="hero-main">
        <div class="line-badge line-badge--${trip.line}">${trip.line}</div>
        <div class="hero-time-block">
          <div class="hero-time">${trip.dep}</div>
          <div class="hero-route">${state.direction === 'to_city' ? (trip.targetName ? `→ ${trip.targetName}` : trip.via) : `${trip.boardStopName} → ${trip.arrStop}`}</div>
        </div>
      </div>
      ${arrivalsHtml}
      ${noteText ? `<div class="hero-note">ℹ ${noteText}</div>` : ''}
    </article>
  `;
}

function buildDepartureRow(trip, idx, isToday, nowMin) {
  const diff = isToday ? trip.depMinutes - nowMin : null;
  const relHtml = isToday && diff >= 0 ? `<span class="dep-rel">${formatRelative(diff)}</span>` : '';

  let inlineStops = '';
  if (state.direction === 'to_city') {
    if (isCustomDest(state.destFilter) && trip.targetArr) {
      const dur = diffMinutes(trip.dep, trip.targetArr);
      inlineStops = `<span>→ ${trip.targetName} <strong>${trip.targetArr}</strong> (${dur} ${t().minUnit})</span>`;
    } else {
      const parts = [];
      if (trip.stops.madaras) parts.push(`Madaras ${trip.stops.madaras}`);
      if (trip.stops.radnica) parts.push(`Obuv ${trip.stops.radnica}`);
      else if (trip.stops.stefanikovo) parts.push(`Štef. nám. ${trip.stops.stefanikovo}`);
      if (trip.stops.zelStanica) parts.push(`Stanica ${trip.stops.zelStanica}`);
      inlineStops = parts.map((p) => `<span>${p}</span>`).join('');
    }
  } else {
    const dur = diffMinutes(trip.dep, trip.arr);
    inlineStops = `<span>→ ${trip.arrStop} <strong>${trip.arr}</strong> (${dur} ${t().minUnit})</span>`;
  }

  let badgeTag = '';
  if (trip.noteKey === 'p10') {
    badgeTag = `<span class="dep-tag">Sídl. Východ → Line 1</span>`;
  } else if (trip.noteKey === 'skip_radnica' || trip.noteKey === 'school_skip_radnica' || trip.noteKey === 'skip_radnica_no31') {
    badgeTag = `<span class="dep-tag">Direct Štef. nám.</span>`;
  } else if (trip.noteKey === 'stops_kostol' || trip.noteKey === 'school_stops_kostol') {
    badgeTag = `<span class="dep-tag">→ Ferčekovce, kostol</span>`;
  } else if (trip.days === 'school') {
    badgeTag = `<span class="dep-tag">${state.lang === 'sk' ? 'Školský spoj' : 'School day'}</span>`;
  }

  return `
    <button type="button" class="dep-row" data-trip-idx="${idx}">
      <div class="line-badge line-badge--sm line-badge--${trip.line}">${trip.line}</div>
      <div class="dep-mid">
        <div class="dep-time-line">
          <span class="dep-time">${trip.dep}</span>
          ${relHtml}
        </div>
        <div class="dep-stops-inline">${inlineStops}</div>
        ${badgeTag}
      </div>
      <span class="dep-chevron" aria-hidden="true">›</span>
    </button>
  `;
}

function getTripsForCurrentView(dayStatus) {
  if (state.direction === 'to_city') {
    return getDeparturesFromKostol(dayStatus, state.destFilter);
  }
  return getReturnDepartures(dayStatus, state.returnStop);
}

function renderDeparturesTab(now, dayStatus) {
  const isToday = dayStatus.isoDate === now.isoDate;
  const trips = getTripsForCurrentView(dayStatus);

  const upcoming = isToday ? trips.filter((tr) => tr.depMinutes >= now.minutesNow) : trips;

  const heroWrap = document.getElementById('next-bus-container');
  const listWrap = document.getElementById('upcoming-list');
  const heading = document.getElementById('upcoming-heading');
  const countEl = document.getElementById('upcoming-count');
  const tomorrowWrap = document.getElementById('tomorrow-preview');

  tomorrowWrap.classList.add('hidden');
  tomorrowWrap.innerHTML = '';

  if (upcoming.length === 0) {
    heroWrap.innerHTML = `
      <div class="empty-card">
        <div class="empty-title">${isToday && trips.length > 0 ? t().noMoreToday : t().noMatch}</div>
        <div class="empty-sub">${t().noMoreSub}</div>
        <button type="button" class="primary-cta" id="empty-taxi-cta">${t().callTaxiCta}</button>
      </div>
    `;
    document.getElementById('empty-taxi-cta')?.addEventListener('click', () => switchTab('taxi'));
    heading.textContent = '';
    countEl.textContent = '';
    listWrap.innerHTML = '';

    if (isToday) {
      const tomStatus = getDayStatus(addDaysIso(now.isoDate, 1));
      const tomTrips = getTripsForCurrentView(tomStatus).slice(0, 4);
      if (tomTrips.length > 0) {
        tomorrowWrap.classList.remove('hidden');
        tomorrowWrap.innerHTML = `
          <div class="section-head">
            <h2>${t().tomorrowFirst}</h2>
            <span class="section-count">${t().regimes[tomStatus.regime]}</span>
          </div>
          <div class="departures-list">
            ${tomTrips.map((tr, i) => buildDepartureRow(tr, i, false, 0)).join('')}
          </div>
        `;
        tomorrowWrap.querySelectorAll('.dep-row').forEach((btn) => {
          btn.addEventListener('click', () => openTripSheet(tomTrips[Number(btn.dataset.tripIdx)]));
        });
      }
    }
  } else {
    const heroTrip = upcoming[0];
    const rest = upcoming.slice(1);
    heroWrap.innerHTML = buildHeroCard(heroTrip, isToday, now.minutesNow);
    heroWrap.querySelector('.hero-card').addEventListener('click', () => openTripSheet(heroTrip));

    heading.textContent = isToday ? t().laterHeading : t().allHeading;
    countEl.textContent = `${rest.length} ${state.lang === 'sk' ? 'spojov' : 'more'}`;
    listWrap.innerHTML = rest.map((tr, i) => buildDepartureRow(tr, i + 1, isToday, now.minutesNow)).join('');
    listWrap.querySelectorAll('.dep-row').forEach((btn) => {
      btn.addEventListener('click', () => openTripSheet(upcoming[Number(btn.dataset.tripIdx)]));
    });
  }

  const links = TIMETABLE_META.links;
  document.getElementById('freshness-card').innerHTML = `
    <div class="freshness-title">${t().freshTitle}</div>
    <div>${t().freshMeta}</div>
    <div style="margin-top:6px;opacity:0.85;">${t().unofficialNote}</div>
    <div class="freshness-links">
      <a class="ext-link" href="${links.line12Pdf}" target="_blank" rel="noopener">📄 Eurobus 12 PDF</a>
      <a class="ext-link" href="${links.line3Pdf}" target="_blank" rel="noopener">📄 Eurobus 3 PDF</a>
      <a class="ext-link" href="${links.imhdLine12}" target="_blank" rel="noopener">🌐 imhd.sk 12</a>
      <a class="ext-link" href="${links.imhdLine3}" target="_blank" rel="noopener">🌐 imhd.sk 3</a>
    </div>
  `;
}

function renderScheduleTab(now, currentDayStatus) {
  const activeRegime = state.schedRegime || currentDayStatus.regime;

  document.getElementById('sdir-to-city').classList.toggle('active', state.schedDir === 'to_city');
  document.getElementById('sdir-to-home').classList.toggle('active', state.schedDir === 'to_fercekovce');

  // Stop selector for Full Table
  document.getElementById('sched-stop-label').textContent =
    state.schedDir === 'to_city' ? t().toStopLabel : t().fromStopLabel;
  populateStopSelect(
    document.getElementById('sched-stop-select'),
    state.schedDir,
    state.schedDir === 'to_city' ? state.schedDest : state.schedReturnStop
  );

  const tabsEl = document.getElementById('sched-regime-tabs');
  const regimeKeys = ['workday_school', 'workday_holiday', 'saturday', 'sunday_holiday'];
  tabsEl.innerHTML = regimeKeys
    .map(
      (rk) =>
        `<button type="button" class="regime-tab ${rk === activeRegime ? 'active' : ''}" data-regime="${rk}">${t().regimeTabs[rk].replace('\n', '<br>')}</button>`
    )
    .join('');

  tabsEl.querySelectorAll('.regime-tab').forEach((b) => {
    b.addEventListener('click', () => {
      state.schedRegime = b.dataset.regime;
      renderScheduleTab(now, currentDayStatus);
    });
  });

  const fakeStatus = {
    regime: activeRegime,
    specialExclusions: activeRegime === currentDayStatus.regime ? currentDayStatus.specialExclusions : [],
  };

  const trips =
    state.schedDir === 'to_city'
      ? getDeparturesFromKostol(fakeStatus, state.schedDest)
      : getReturnDepartures(fakeStatus, state.schedReturnStop);

  const byHour = new Map();
  for (const tr of trips) {
    const h = Number(tr.dep.split(':')[0]);
    if (!byHour.has(h)) byHour.set(h, []);
    byHour.get(h).push(tr);
  }

  const isViewingTodayRegime = activeRegime === currentDayStatus.regime && currentDayStatus.isoDate === now.isoDate;
  const nextTrip = isViewingTodayRegime ? trips.find((tr) => tr.depMinutes >= now.minutesNow) : null;

  const container = document.getElementById('schedule-table-container');
  if (trips.length === 0) {
    container.innerHTML = `<div class="empty-card"><div class="empty-title">${t().noMatch}</div></div>`;
  } else {
    const rows = [];
    for (const [hour, list] of [...byHour.entries()].sort((a, b) => a[0] - b[0])) {
      const chips = list
        .map((tr) => {
          const min = tr.dep.split(':')[1];
          const isPast = isViewingTodayRegime && tr.depMinutes < now.minutesNow;
          const isNext = nextTrip && nextTrip.line === tr.line && nextTrip.tripNo === tr.tripNo && nextTrip.dep === tr.dep;
          return `<button type="button" class="min-chip min-chip--${tr.line} ${isPast ? 'min-chip--past' : ''} ${isNext ? 'min-chip--next' : ''}" data-line="${tr.line}" data-trip="${tr.tripNo}">
            <span>${min}</span><span class="min-line-tag">L${tr.line}</span>
          </button>`;
        })
        .join('');
      rows.push(`
        <div class="hour-row">
          <div class="hour-label">${String(hour).padStart(2, '0')}</div>
          <div class="hour-mins">${chips}</div>
        </div>
      `);
    }

    container.innerHTML = `<div class="hour-table">${rows.join('')}</div>`;
    container.querySelectorAll('.min-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = trips.find(
          (tr) => tr.line === Number(btn.dataset.line) && tr.tripNo === Number(btn.dataset.trip)
        );
        if (found) openTripSheet(found);
      });
    });
  }

  document.getElementById('schedule-legend').innerHTML = t().legendHtml;
}

function renderTaxiTab() {
  document.getElementById('pickup-label').textContent = t().pickupLabel;
  document.getElementById('copy-pickup-btn').textContent = t().copyBtn;
  document.getElementById('taxi-nonstop-heading').textContent = t().taxiNonstop;
  document.getElementById('taxi-order-sub').textContent = t().taxiOrderSub;
  document.getElementById('taxi-other-heading').textContent = t().taxiOther;
  document.getElementById('taxi-price-note').textContent = `ℹ ${t().taxiPriceNote}`;

  const sorted = [...LOCAL_TAXIS].sort((a, b) => a.priceRank - b.priceRank);
  const priced = sorted.filter((tx) => tx.minFareEur !== null);
  const unpriced = sorted.filter((tx) => tx.minFareEur === null);

  const buildTaxiCard = (tx, rankNum) => {
    const isFav = state.favTaxis.includes(tx.id);
    const priceText = state.lang === 'sk' ? tx.priceBadgeSk : tx.priceBadgeEn;
    const phonesHtml = tx.phones
      .map(
        (ph, i) => `
      <a href="tel:${ph.tel}" class="call-btn ${i > 0 ? 'call-btn--secondary' : ''}">
        <span class="call-meta">
          <span class="call-number-big">${ph.display}</span>
          <span class="call-sub">${ph.label}</span>
        </span>
        <span aria-hidden="true">📞</span>
      </a>`
      )
      .join('');

    return `
      <article class="taxi-card ${isFav ? 'taxi-card--fav' : ''}">
        <div class="taxi-head">
          <div class="taxi-name-wrap">
            <span class="taxi-rank">#${rankNum}</span>
            <span class="taxi-name">${tx.name}</span>
          </div>
          <button type="button" class="fav-btn" data-fav-taxi="${tx.id}" aria-label="Favorite">${isFav ? '★' : '☆'}</button>
        </div>
        <div class="taxi-badges">
          <span class="badge-price">${priceText}</span>
          ${tx.nonstop ? '<span class="badge-247">24/7 NONSTOP</span>' : ''}
        </div>
        <div class="taxi-note">${state.lang === 'sk' ? tx.noteSk : tx.noteEn}</div>
        <div class="phone-grid">${phonesHtml}</div>
      </article>
    `;
  };

  document.getElementById('taxi-featured-list').innerHTML = priced
    .map((tx, idx) => buildTaxiCard(tx, idx + 1))
    .join('');
  document.getElementById('taxi-other-list').innerHTML = unpriced
    .map((tx, idx) => buildTaxiCard(tx, priced.length + idx + 1))
    .join('');

  document.querySelectorAll('[data-fav-taxi]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.favTaxi;
      if (state.favTaxis.includes(id)) {
        state.favTaxis = state.favTaxis.filter((x) => x !== id);
      } else {
        state.favTaxis = [id, ...state.favTaxis];
      }
      localStorage.setItem('snv_fav_taxis', JSON.stringify(state.favTaxis));
      renderTaxiTab();
    });
  });

  document.getElementById('taxi-stands').innerHTML = `
    <h3>📍 ${t().standsTitle}</h3>
    <ul>${t().stands.map((s) => `<li>${s}</li>`).join('')}</ul>
  `;
}

function openTripSheet(trip) {
  const backdrop = document.getElementById('sheet-backdrop');
  const titleEl = document.getElementById('sheet-title');
  const bodyEl = document.getElementById('sheet-body');

  titleEl.innerHTML = `<span class="line-pill line-pill--${trip.line}">${trip.line}</span> ${t().lineLabel(trip.line)} · ${t().tripNoLabel(trip.tripNo)}`;

  const seq = trip.seqKind === 'outbound' ? SEQUENCE_OUTBOUND : SEQUENCE_INBOUND;
  const focusIds = new Set([trip.boardStopId, trip.arrStopId, trip.targetStopId].filter(Boolean));
  if (trip.targetStopId === 'city') {
    focusIds.add(trip.stops.radnica ? 'radnica' : 'stefanikovo');
  }

  const timelineItems = seq
    .filter((id) => Boolean(trip.stops[id]))
    .map((id) => {
      const isBoard = id === trip.boardStopId;
      const isTarget =
        id === trip.arrStopId ||
        id === trip.targetStopId ||
        (trip.targetStopId === 'city' && id === (trip.stops.radnica ? 'radnica' : 'stefanikovo'));
      return {
        time: trip.stops[id],
        name: STOPS[id]?.name || id,
        sub: isBoard ? t().boardingSub : isTarget ? t().destSub : '',
        focus: focusIds.has(id) && (isBoard || isTarget),
      };
    });

  const noteText = trip.noteKey ? t().notes[trip.noteKey] : null;
  bodyEl.innerHTML = `
    ${noteText ? `<div class="hero-note" style="margin-top:0;margin-bottom:10px;">ℹ ${noteText}</div>` : ''}
    <div class="timeline">
      ${timelineItems
        .map(
          (item) => `
        <div class="tl-item ${item.focus ? 'tl-item--focus' : ''}">
          <div class="tl-time">${item.time}</div>
          <div class="tl-dot"></div>
          <div>
            <div class="tl-stop">${item.name}</div>
            ${item.sub ? `<div class="tl-stop-sub">${item.sub}</div>` : ''}
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;

  backdrop.classList.remove('hidden');
}

function closeTripSheet() {
  document.getElementById('sheet-backdrop').classList.add('hidden');
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${tabName}`);
  });
  document.querySelectorAll('.nav-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderAll() {
  const now = getSlovakiaNow();
  const isoDate = getSelectedIsoDate(now);
  const dayStatus = getDayStatus(isoDate);

  renderHeader(now, dayStatus);
  renderFilterRow();
  renderRouteHint(dayStatus);
  renderDeparturesTab(now, dayStatus);
  renderScheduleTab(now, dayStatus);
  renderTaxiTab();
}

function bindEvents() {
  document.getElementById('font-toggle').addEventListener('click', () => {
    const order = ['normal', 'large', 'xl'];
    const next = order[(order.indexOf(state.fontSize) + 1) % order.length];
    state.fontSize = next;
    localStorage.setItem('snv_font_size', next);
    applyFontSize();
    showToast(t().fontLabels[next]);
  });

  document.getElementById('lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'sk' : 'en';
    localStorage.setItem('snv_lang', state.lang);
    document.documentElement.lang = state.lang;
    renderAll();
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const darkNow =
      state.theme === 'dark' ||
      (state.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    state.theme = darkNow ? 'light' : 'dark';
    localStorage.setItem('snv_theme', state.theme);
    applyTheme();
  });

  document.querySelectorAll('.date-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.datePreset = btn.dataset.datePreset;
      state.schedRegime = null;
      renderAll();
    });
  });

  document.getElementById('date-input').addEventListener('change', (e) => {
    if (e.target.value) {
      state.datePreset = 'custom';
      state.customIsoDate = e.target.value;
      state.schedRegime = null;
      renderAll();
    }
  });

  document.getElementById('dir-to-city').addEventListener('click', () => {
    state.direction = 'to_city';
    renderAll();
  });
  document.getElementById('dir-to-home').addEventListener('click', () => {
    state.direction = 'to_fercekovce';
    renderAll();
  });

  document.getElementById('stop-select').addEventListener('change', (e) => {
    if (state.direction === 'to_city') {
      state.destFilter = e.target.value;
    } else {
      state.returnStop = e.target.value;
    }
    renderAll();
  });

  document.getElementById('sdir-to-city').addEventListener('click', () => {
    state.schedDir = 'to_city';
    renderAll();
  });
  document.getElementById('sdir-to-home').addEventListener('click', () => {
    state.schedDir = 'to_fercekovce';
    renderAll();
  });

  document.getElementById('sched-stop-select').addEventListener('change', (e) => {
    if (state.schedDir === 'to_city') {
      state.schedDest = e.target.value;
    } else {
      state.schedReturnStop = e.target.value;
    }
    renderAll();
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('copy-pickup-btn').addEventListener('click', async () => {
    const text = 'Ferčekovce, kostol, Spišská Nová Ves';
    try {
      await navigator.clipboard.writeText(text);
      showToast(t().copied);
    } catch {
      showToast(text);
    }
  });

  document.getElementById('sheet-close').addEventListener('click', closeTripSheet);
  document.getElementById('sheet-backdrop').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeTripSheet();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeTripSheet();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') renderAll();
  });
}

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

applyTheme();
applyFontSize();
bindEvents();
renderAll();
setInterval(renderAll, 15000);
