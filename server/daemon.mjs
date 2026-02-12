import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const PID_FILE = process.env.PID_FILE || '/tmp/ai-dashboard.pid';
const LOG_FILE = process.env.LOG_FILE || '/tmp/ai-dashboard.log';
const HOST = process.env.HOST || '0.0.0.0';
const PORT = process.env.PORT || '4173';

function isRunning(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function readPid() {
  try {
    return Number(String(fs.readFileSync(PID_FILE, 'utf8')).trim());
  } catch {
    return null;
  }
}

function writePid(pid) {
  fs.writeFileSync(PID_FILE, String(pid), 'utf8');
}

function stop() {
  const pid = readPid();
  if (!pid) {
    console.log('[ai-dashboard] no pid file; nothing to stop');
    return;
  }
  if (!isRunning(pid)) {
    console.log(`[ai-dashboard] pid ${pid} not running; cleaning pid file`);
    try { fs.unlinkSync(PID_FILE); } catch {}
    return;
  }
  process.kill(pid, 'SIGTERM');
  console.log(`[ai-dashboard] sent SIGTERM to pid ${pid}`);
}

function start() {
  const existing = readPid();
  if (existing && isRunning(existing)) {
    console.log(`[ai-dashboard] already running pid=${existing}`);
    return;
  }

  const out = fs.openSync(LOG_FILE, 'a');
  const err = fs.openSync(LOG_FILE, 'a');

  const child = spawn(process.execPath, [path.resolve('server/index.mjs')], {
    detached: true,
    stdio: ['ignore', out, err],
    env: { ...process.env, HOST, PORT },
  });

  child.unref();
  writePid(child.pid);
  console.log(`[ai-dashboard] started pid=${child.pid} host=${HOST} port=${PORT}`);
  console.log(`[ai-dashboard] log=${LOG_FILE}`);
}

const cmd = process.argv[2] || 'start';
if (cmd === 'start') start();
else if (cmd === 'stop') stop();
else if (cmd === 'restart') { stop(); setTimeout(start, 200); }
else if (cmd === 'status') {
  const pid = readPid();
  console.log(pid && isRunning(pid) ? `[ai-dashboard] running pid=${pid}` : '[ai-dashboard] not running');
}
else {
  console.error('Usage: node server/daemon.mjs [start|stop|restart|status]');
  process.exit(2);
}
