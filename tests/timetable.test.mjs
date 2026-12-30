import test from 'node:test';
import assert from 'node:assert/strict';
import { getDayStatus, getPublicHoliday, getSchoolHoliday } from '../js/calendar.js';
import {
  getDeparturesFromKostol,
  getReturnDepartures,
  LOCAL_TAXIS,
} from '../js/data.js';

test('Calendar: today 2026-12-30 is workday during Christmas school holidays', () => {
  const st = getDayStatus('2026-12-30');
  assert.equal(st.regime, 'workday_holiday');
  assert.equal(st.publicHoliday, null);
  assert.equal(st.schoolHoliday?.sk, 'Vianočné prázdniny');
});

test('Calendar: school days vs Košický kraj school holidays', () => {
  assert.equal(getDayStatus('2026-12-15').regime, 'workday_school');
  assert.equal(getDayStatus('2026-12-22').regime, 'workday_school');
  assert.equal(getDayStatus('2026-12-23').regime, 'workday_holiday');
  assert.equal(getDayStatus('2027-01-07').regime, 'workday_holiday');
  assert.equal(getDayStatus('2027-01-08').regime, 'workday_school');
  assert.equal(getDayStatus('2027-02-01').regime, 'workday_holiday'); // Polročné
  assert.equal(getDayStatus('2027-02-24').regime, 'workday_holiday'); // Jarné KE kraj
  assert.equal(getDayStatus('2027-03-01').regime, 'workday_school');
  assert.equal(getDayStatus('2027-07-15').regime, 'workday_holiday'); // Letné
});

test('Calendar: Slovak public holidays (including 2026 vs 2027 rules and Easter)', () => {
  // 2026 special consolidation rules: 8.5. & 15.9. were regular workdays in 2026
  assert.equal(getPublicHoliday('2026-05-08'), null);
  assert.equal(getPublicHoliday('2026-09-15'), null);
  assert.equal(getPublicHoliday('2026-11-17'), null);
  assert.equal(getPublicHoliday('2026-09-01'), null);

  // 2027: 8.5. and 15.9. return as public holidays; 17.11. & 1.9. stay workdays
  assert.ok(getPublicHoliday('2027-05-08'));
  assert.ok(getPublicHoliday('2027-09-15'));
  assert.equal(getPublicHoliday('2027-11-17'), null);
  assert.equal(getPublicHoliday('2027-09-01'), null);

  // Easter 2027: Good Friday = 26 Mar, Easter Monday = 29 Mar
  assert.equal(getDayStatus('2027-03-26').regime, 'sunday_holiday');
  assert.equal(getDayStatus('2027-03-29').regime, 'sunday_holiday');

  // Christmas & New Year
  assert.equal(getDayStatus('2026-12-24').regime, 'sunday_holiday');
  assert.equal(getDayStatus('2026-12-26').regime, 'sunday_holiday');
  assert.equal(getDayStatus('2027-01-01').regime, 'sunday_holiday');
  assert.equal(getDayStatus('2027-01-06').regime, 'sunday_holiday');
});

test('Timetable Line 3 & 12 from Ferčekovce, kostol matches official Eurobus PDFs', () => {
  // Regular school day (2027-01-08 Friday)
  const schoolDay = getDayStatus('2027-01-08');
  const schoolTrips = getDeparturesFromKostol(schoolDay, 'all');
  const schoolL3 = schoolTrips.filter((t) => t.line === 3).map((t) => t.dep);
  const schoolL12 = schoolTrips.filter((t) => t.line === 12).map((t) => t.dep);

  assert.deepEqual(schoolL3, ['06:06', '06:49', '07:15', '13:21', '14:21', '15:12', '16:06', '17:45', '22:50']);
  assert.deepEqual(schoolL12, [
    '04:23', '05:16', '06:21', '07:39', '08:39', '09:31', '10:39', '11:31',
    '12:39', '13:39', '14:39', '15:05', '15:30', '16:39', '17:11', '18:11',
    '18:56', '19:56', '21:25',
  ]);

  // School holiday workday (2026-12-30 Wednesday) -> omits school-only Line 3 (07:15, 14:21, 15:12)
  const holWorkday = getDayStatus('2026-12-30');
  const holL3 = getDeparturesFromKostol(holWorkday, 'all').filter((t) => t.line === 3).map((t) => t.dep);
  assert.deepEqual(holL3, ['06:06', '06:49', '13:21', '16:06', '17:45', '22:50']);

  // Regular Saturday (2027-01-09) -> includes 06:10 Line 12
  const sat = getDayStatus('2027-01-09');
  const satL12 = getDeparturesFromKostol(sat, 'all').filter((t) => t.line === 12).map((t) => t.dep);
  const satL3 = getDeparturesFromKostol(sat, 'all').filter((t) => t.line === 3).map((t) => t.dep);
  assert.deepEqual(satL3, ['18:11', '18:55']);
  assert.deepEqual(satL12, [
    '06:10', '06:39', '07:29', '08:39', '09:30', '10:39', '11:30', '12:39',
    '13:30', '14:39', '15:30', '16:39', '17:11', '19:56', '21:25',
  ]);

  // Sunday (2027-01-10) -> NO 06:10 Line 12
  const sun = getDayStatus('2027-01-10');
  const sunL12 = getDeparturesFromKostol(sun, 'all').filter((t) => t.line === 12).map((t) => t.dep);
  assert.ok(!sunL12.includes('06:10'));
  assert.equal(sunL12[0], '06:39');
});

test('Special Eurobus exclusions: Dec 24, Dec 26, Dec 31', () => {
  // Dec 24: trips with no24 (18:11 L3, 19:56 L12, 21:25 L12) must NOT run
  const dec24 = getDeparturesFromKostol(getDayStatus('2026-12-24'), 'all').map((t) => `${t.line}@${t.dep}`);
  assert.ok(!dec24.includes('3@18:11'));
  assert.ok(!dec24.includes('12@19:56'));
  assert.ok(!dec24.includes('12@21:25'));
  assert.ok(dec24.includes('3@18:55')); // still runs!

  // Dec 26 (Saturday + holiday): 06:10 L12 must NOT run
  const dec26 = getDeparturesFromKostol(getDayStatus('2026-12-26'), 'all').map((t) => `${t.line}@${t.dep}`);
  assert.ok(!dec26.includes('12@06:10'));

  // Dec 31 (Thursday in Christmas school holidays): 22:50 L3 (no31) must NOT run
  const dec31 = getDeparturesFromKostol(getDayStatus('2026-12-31'), 'all').map((t) => `${t.line}@${t.dep}`);
  assert.ok(!dec31.includes('3@22:50'));
  const dec31Ret = getReturnDepartures(getDayStatus('2026-12-31'), 'zelStanica').map((t) => `${t.line}@${t.dep}`);
  assert.ok(!dec31Ret.includes('12@22:27'));
});

test('Destination filters: Madaras, City/Obuv, Railway St., and Return trips', () => {
  const schoolDay = getDayStatus('2027-01-08');

  // Madaras: only Line 12 stops at Madaras park-ZOO
  const toMadaras = getDeparturesFromKostol(schoolDay, 'madaras');
  assert.ok(toMadaras.length > 0);
  assert.ok(toMadaras.every((t) => t.line === 12 && t.stops.madaras));

  // City & Railway: 06:21 Line 12 (p10) ends at Sídl. Východ so MUST be excluded!
  const toCity = getDeparturesFromKostol(schoolDay, 'city');
  const toRail = getDeparturesFromKostol(schoolDay, 'railway');
  assert.ok(!toCity.some((t) => t.dep === '06:21'));
  assert.ok(!toRail.some((t) => t.dep === '06:21'));

  // Return from Madaras: only Line 12
  const fromMadaras = getReturnDepartures(schoolDay, 'madaras');
  assert.ok(fromMadaras.length > 0);
  assert.ok(fromMadaras.every((t) => t.line === 12));

  // Return from Railway Station: includes Line 3 12:46 directly to Ferčekovce, kostol
  const fromRail = getReturnDepartures(schoolDay, 'zelStanica');
  const directKostol = fromRail.find((t) => t.line === 3 && t.dep === '12:46');
  assert.ok(directKostol);
  assert.equal(directKostol.arrStop, 'Ferčekovce, kostol');
});

test('Any-stop selection: from Ferčekovce, kostol to any stop & from any stop to Ferčekovce', () => {
  const schoolDay = getDayStatus('2027-01-08');

  // From Ferčekovce, kostol -> Športová hala (Line 3 non-express only)
  const toHala = getDeparturesFromKostol(schoolDay, 'sportovaHala');
  assert.ok(toHala.length > 0);
  assert.ok(toHala.every((t) => t.line === 3 && t.targetArr));
  assert.equal(toHala.find((t) => t.dep === '06:06')?.targetArr, '06:15');
  assert.equal(toHala.find((t) => t.dep === '14:21'), undefined); // express skips Športová hala

  // From Ferčekovce, kostol -> Dom dôchodcov (both Line 12 & Line 3 p17)
  const toDom = getDeparturesFromKostol(schoolDay, 'domDochodcov');
  assert.ok(toDom.some((t) => t.line === 3 && t.dep === '06:06' && t.targetArr === '06:12'));
  assert.ok(toDom.some((t) => t.line === 12 && t.dep === '07:39' && t.targetArr === '07:46'));

  // From Ferčekovce, kostol -> Javorová ul. (Line 12 only)
  const toJavorova = getDeparturesFromKostol(schoolDay, 'javorova');
  assert.ok(toJavorova.length > 0 && toJavorova.every((t) => t.line === 12));

  // To Ferčekovce from Športová hala (Line 3 outbound only)
  const fromHala = getReturnDepartures(schoolDay, 'sportovaHala');
  assert.ok(fromHala.length > 0 && fromHala.every((t) => t.line === 3));
  assert.equal(fromHala.find((t) => t.dep === '12:55')?.arrStop, 'Ferčekovce, kostol');
  assert.equal(fromHala.find((t) => t.dep === '12:55')?.arr, '13:04');

  // To Ferčekovce from Dom dôchodcov (both Line 3 & Line 12)
  const fromDom = getReturnDepartures(schoolDay, 'domDochodcov');
  assert.ok(fromDom.some((t) => t.line === 3 && t.dep === '06:06' && t.arr === '06:10'));
  assert.ok(fromDom.some((t) => t.line === 12 && t.dep === '07:22' && t.arr === '07:27'));

  // To Ferčekovce, kostol from Novoveská Huta, Poľovník (both Line 3 & Line 12 arrive directly at kostol!)
  const fromHuta = getReturnDepartures(schoolDay, 'novHutaPolovnik');
  assert.ok(fromHuta.length > 15);
  assert.ok(fromHuta.every((t) => t.arrStop === 'Ferčekovce, kostol'));
  assert.equal(fromHuta.find((t) => t.line === 3 && t.dep === '06:00')?.arr, '06:06');
  assert.equal(fromHuta.find((t) => t.line === 12 && t.dep === '07:33')?.arr, '07:39');
});

test('Local taxis are sorted cheapest to most expensive with valid +421 phone numbers', () => {
  assert.ok(LOCAL_TAXIS.length >= 9);
  for (let i = 0; i < LOCAL_TAXIS.length; i++) {
    const tx = LOCAL_TAXIS[i];
    assert.equal(tx.priceRank, i + 1);
    assert.ok(tx.phones.length > 0);
    for (const ph of tx.phones) {
      assert.match(ph.tel, /^\+421\d{8,9}$/);
    }
  }
  assert.equal(LOCAL_TAXIS[0].id, 'al');
  assert.equal(LOCAL_TAXIS[1].id, 'city');
  assert.equal(LOCAL_TAXIS[2].id, 'okay');
  assert.equal(LOCAL_TAXIS[3].id, 'abc');
  assert.equal(LOCAL_TAXIS[4].id, 'ack');
});
