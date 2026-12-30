import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHECKSUMS_PATH = path.resolve(__dirname, '../timetables-checksums.json');
const UA = 'Mozilla/5.0 (compatible; snv-bus-timetable-checker/1.0)';

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function resolveUrl(href, baseUrl) {
  return new URL(href, baseUrl).toString();
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.text();
}

async function fetchBytes(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function findPdfUrl(html, lineCode, indexUrl) {
  // Matches Eurobus MHD SNV line codes like 810103.pdf, 810103_1.pdf, 810112_2.pdf
  const re = new RegExp(`href=["']([^"']*${lineCode}[^"']*\\.pdf)["']`, 'i');
  const m = html.match(re);
  return m ? resolveUrl(m[1], indexUrl) : null;
}

function writeGithubOutput(key, value) {
  const outFile = process.env.GITHUB_OUTPUT;
  if (!outFile) return;
  const delim = `EOF_${crypto.randomBytes(8).toString('hex')}`;
  fs.appendFileSync(outFile, `${key}<<${delim}\n${value}\n${delim}\n`, 'utf8');
}

async function main() {
  const baseline = JSON.parse(fs.readFileSync(CHECKSUMS_PATH, 'utf8'));
  const html = await fetchText(baseline.indexUrl);

  const lineCodes = { '3': '810103', '12': '810112' };
  const changes = [];

  for (const [line, code] of Object.entries(lineCodes)) {
    const prev = baseline.lines[line];
    const currentUrl = findPdfUrl(html, code, baseline.indexUrl);
    if (!currentUrl) {
      changes.push(`- **Line ${line}**: PDF link matching \`${code}*.pdf\` not found on Eurobus index page.`);
      continue;
    }

    const bytes = await fetchBytes(currentUrl);
    const currentHash = sha256(bytes);

    if (currentUrl !== prev.url || currentHash !== prev.sha256) {
      changes.push(
        `- **Line ${line}** changed!\n` +
        `  - Previous URL: ${prev.url}\n` +
        `  - Current URL: ${currentUrl}\n` +
        `  - Previous SHA-256: \`${prev.sha256}\` (${prev.bytes} B)\n` +
        `  - Current SHA-256: \`${currentHash}\` (${bytes.length} B)`
      );
    } else {
      console.log(`Line ${line}: unchanged (${currentUrl}, ${currentHash.slice(0, 12)}…)`);
    }
  }

  // Also flag if within 14 days of validTo expiry
  const todayIso = new Date().toISOString().slice(0, 10);
  const daysLeft = Math.floor((Date.parse(baseline.validTo) - Date.parse(todayIso)) / 86400000);
  if (daysLeft <= 14) {
    changes.push(`- **Validity reminder**: current timetable valid until \`${baseline.validTo}\` (${daysLeft} days left).`);
  }

  if (changes.length > 0) {
    const report = changes.join('\n');
    console.log('CHANGES DETECTED:\n' + report);
    writeGithubOutput('changed', 'true');
    writeGithubOutput('report', report);
  } else {
    console.log('All Eurobus MHD SNV Line 3 & 12 timetables are up to date.');
    writeGithubOutput('changed', 'false');
    writeGithubOutput('report', '');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
