#!/usr/bin/env node
// USpeak Daily — Automated 08:00 AM (UTC+7 Vietnam) Daily Upgrade Publisher
// Runs via .github/workflows/daily-8am-upgrade.yml every morning at 08:00 AM VN time!

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AUTO_UPGRADE_STATE,
  DAILY_UPGRADE_SCHEDULE,
  computeClockUpgradeDayVN,
} from '../src/data/daily-upgrades-state.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const STATE_PATH = path.join(ROOT, 'src/data/daily-upgrades-state.js');
const SW_PATH = path.join(ROOT, 'sw.js');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const dayArg = args.find((a) => a.startsWith('--day='));
const envTargetDay = process.env.TARGET_DAY ? Number(process.env.TARGET_DAY) : null;

const currentPublished = Number(AUTO_UPGRADE_STATE.publishedDay) || 0;
const maxDay = Number(AUTO_UPGRADE_STATE.totalScheduledDays) || 6;

let targetDay;
if (dayArg) {
  targetDay = Number(dayArg.split('=')[1]);
} else if (envTargetDay !== null && !Number.isNaN(envTargetDay) && envTargetDay > 0) {
  targetDay = envTargetDay;
} else {
  const clockDay = computeClockUpgradeDayVN(new Date());
  // Advance to clockDay (or +1 on scheduled 08:00 AM trigger if within 6 days)
  targetDay = Math.max(clockDay, Math.min(maxDay, currentPublished + 1));
}

targetDay = Math.max(0, Math.min(maxDay, targetDay));

if (targetDay <= currentPublished) {
  console.log(`Already at Day ${currentPublished}/${maxDay}. No new daily drop needed.`);
  process.exit(0);
}

const dropMeta = DAILY_UPGRADE_SCHEDULE.find((x) => x.day === targetDay);
const nowVN = new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().replace('Z', '+07:00');

console.log(`Publishing 08:00 AM Daily Upgrade: Day ${currentPublished} -> Day ${targetDay}/${maxDay}`);
console.log(`Feature: ${dropMeta?.title || 'Daily Upgrade'}`);
console.log(`Total Listening Drills live: ${dropMeta?.listeningTotal || 70}`);

if (dryRun) {
  console.log('[DRY RUN] Skipping file writes.');
  process.exit(0);
}

// 1. Update publishedDay & lastAutoUpdateISO in src/data/daily-upgrades-state.js
let stateSrc = fs.readFileSync(STATE_PATH, 'utf8');
stateSrc = stateSrc.replace(/publishedDay:\s*\d+,/, `publishedDay: ${targetDay},`);
stateSrc = stateSrc.replace(/lastAutoUpdateISO:\s*'[^']*',/, `lastAutoUpdateISO: '${nowVN}',`);
fs.writeFileSync(STATE_PATH, stateSrc, 'utf8');

// 2. Bump Service Worker cache version in sw.js so phones auto-refresh
let swSrc = fs.readFileSync(SW_PATH, 'utf8');
const swMatch = swSrc.match(/uspeak-daily-v(\d+)/);
if (swMatch) {
  const nextVer = Number(swMatch[1]) + 1;
  swSrc = swSrc.replace(/uspeak-daily-v\d+/, `uspeak-daily-v${nextVer}`);
  fs.writeFileSync(SW_PATH, swSrc, 'utf8');
  console.log(`Bumped sw.js cache: uspeak-daily-v${swMatch[1]} -> uspeak-daily-v${nextVer}`);
}

console.log('Daily 8:00 AM upgrade files updated successfully!');
