import path from 'path';
import fs from 'fs';
import XLSX from 'xlsx';
import dotenv from 'dotenv';
import { initDb } from '../src/db.js';
import { Subscriber } from '../src/models/Subscriber.js';

dotenv.config();

async function run() {
  try {
    const excelPath = process.argv[2] || process.env.EXCEL_PATH;
    if (!excelPath) {
      console.error('Usage: npm run import:excel -- <excel_file.xlsx>');
      process.exit(1);
    }

    const abs = path.resolve(excelPath);
    if (!fs.existsSync(abs)) {
      console.error('File not found:', abs);
      process.exit(1);
    }

    await initDb();

    const wb = XLSX.readFile(abs);
    const sheetName = wb.SheetNames[0];
    const ws = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(ws, { defval: null });

    if (process.argv.includes('--peek')) {
      console.log('Previewing first rows (up to 5):');
      console.log(JSON.stringify(rows.slice(0, 5), null, 2));
      process.exit(0);
    }

    const normalizeKey = (k) => k
      ? String(k).toLowerCase().replace(/[\s_.-]+/g, '')
      : '';

    const regionKeys = new Set([
      'region', 'viloyat', 'hudud', 'oblast', 'province'
    ]);
    const subsKeys = new Set([
      'subscribers', 'subscriber', 'abonent', 'abonentlar', 'count', 'qty', 'quantity', 'abonentlarsoni', 'abonentlar_soni'
    ]);

    const data = [];
    for (const r of rows) {
      const norm = {};
      Object.keys(r).forEach((k) => { norm[normalizeKey(k)] = r[k]; });

      let region = '';
      for (const key of Object.keys(norm)) {
        if (regionKeys.has(key)) { region = norm[key]; break; }
      }
      region = (region ?? '').toString().trim();

      let subsRaw = null;
      for (const key of Object.keys(norm)) {
        if (subsKeys.has(key)) { subsRaw = norm[key]; break; }
      }

      if (subsRaw == null) subsRaw = r.Subscribers ?? r.subscribers ?? r.Count ?? r.count ?? null;

      if (typeof subsRaw === 'string') {
        subsRaw = subsRaw.replace(/[^0-9.-]/g, '');
      }
      const subscribers = subsRaw === null || subsRaw === '' ? null : Number(subsRaw);

      if (!region || subscribers == null || Number.isNaN(subscribers)) continue;
      data.push({ region, subscribers: Math.trunc(subscribers) });
    }

    if (!data.length) {
      const headerSample = rows[0] ? Object.keys(rows[0]) : [];
      console.error('No valid rows found. Ensure headers include at least Region and Subscribers (Item, Units are optional).');
      console.error('Detected headers from first row:', headerSample);
      process.exit(1);
    }

    await Subscriber.sync();
    await Subscriber.bulkCreate(data, { validate: true });

    console.log(`Imported ${data.length} rows from ${path.basename(abs)}`);
    process.exit(0);
  } catch (err) {
    console.error('Import failed:', err);
    process.exit(1);
  }
}

run();
