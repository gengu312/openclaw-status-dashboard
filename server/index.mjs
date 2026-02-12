import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 4173);
const DIST_DIR = process.env.DIST_DIR || path.resolve(__dirname, '..', 'dist');

function exec(cmd, args, timeoutMs = 2000) {
  return new Promise((resolve) => {
    execFile(cmd, args, { timeout: timeoutMs, maxBuffer: 1024 * 1024 }, (err, stdout, stderr) => {
      resolve({ ok: !err, stdout: String(stdout || '').trim(), stderr: String(stderr || '').trim(), err: err ? String(err.message || err) : null });
    });
  });
}

async function getDiskUsageRoot() {
  // macOS: df -k / => parse Used/Avail/Capacity
  const r = await exec('df', ['-k', '/']);
  if (!r.ok) return null;
  const lines = r.stdout.split(/\r?\n/);
  if (lines.length < 2) return null;
  const parts = lines[1].split(/\s+/).filter(Boolean);
  // Filesystem 1024-blocks Used Available Capacity iused ifree %iused Mounted
  const usedKb = Number(parts[2]);
  const availKb = Number(parts[3]);
  const capacity = parts[4];
  return {
    usedGb: usedKb / 1024 / 1024,
    availGb: availKb / 1024 / 1024,
    capacity,
  };
}

function stripAnsi(s) {
  // Remove terminal color/control sequences so UI doesn't show \u001b[xxm
  return String(s || '').replace(/\x1B\[[0-?]*[ -/]*[@-~]/g, '');
}

async function getOpenClawGatewayStatus() {
  // Best-effort. If openclaw not on PATH or returns non-zero, we still return something.
  const r = await exec('openclaw', ['gateway', 'status'], 5000);
  if (!r.ok) return { ok: false, summary: stripAnsi(r.stderr || r.err || 'unknown') };
  return { ok: true, summary: stripAnsi(r.stdout) };
}

function bytesToGb(b) {
  return b / 1024 / 1024 / 1024;
}

async function buildDashboard() {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = totalMem - freeMem;

  const load = os.loadavg(); // [1m, 5m, 15m]
  const cpuCount = os.cpus()?.length || 1;
  // Rough “CPU usage” proxy on macOS without privileged APIs: load1 / cpuCount
  const cpuUsagePct = Math.min(100, Math.max(0, (load[0] / cpuCount) * 100));

  const disk = await getDiskUsageRoot();
  const gw = await getOpenClawGatewayStatus();

  // Network IPs (LAN/Tailscale/etc.) for convenience
  const ifs = os.networkInterfaces();
  const ips = [];
  for (const [name, addrs] of Object.entries(ifs)) {
    for (const a of (addrs || [])) {
      if (a.family === 'IPv4' && !a.internal) ips.push(`${name}: ${a.address}`);
    }
  }

  const modules = [
    {
      id: 'cpu-load1',
      type: 'stat',
      title: 'CPU 负载(1m)',
      span: 3,
      value: cpuUsagePct.toFixed(1),
      unit: '%',
      changeType: 'neutral',
      icon: 'cpu',
      status: cpuUsagePct > 80 ? 'warning' : 'normal',
      description: `load1=${load[0].toFixed(2)} / ${cpuCount} cores`,
    },
    {
      id: 'mem-used',
      type: 'stat',
      title: '内存已用',
      span: 3,
      value: bytesToGb(usedMem).toFixed(1),
      unit: 'GB',
      changeType: 'neutral',
      icon: 'memory',
      status: (usedMem / totalMem) > 0.85 ? 'warning' : 'normal',
      description: `总 ${bytesToGb(totalMem).toFixed(0)}GB`,
    },
    {
      id: 'disk-root',
      type: 'stat',
      title: '磁盘(/)已用',
      span: 3,
      value: disk ? disk.usedGb.toFixed(1) : '--',
      unit: 'GB',
      changeType: 'neutral',
      icon: 'hardDrive',
      status: disk && disk.capacity ? (Number(String(disk.capacity).replace('%','')) > 85 ? 'warning' : 'normal') : 'normal',
      description: disk ? `可用 ${disk.availGb.toFixed(1)}GB / ${disk.capacity}` : 'df 读取失败',
    },
    {
      id: 'uptime',
      type: 'stat',
      title: 'Uptime',
      span: 3,
      value: (os.uptime() / 3600).toFixed(1),
      unit: 'h',
      changeType: 'neutral',
      icon: 'clock',
      status: 'normal',
      description: '系统运行时长',
    },
    {
      id: 'load-trend',
      type: 'lineChart',
      title: 'Load Average',
      span: 6,
      height: 260,
      showArea: true,
      showLegend: true,
      xAxis: ['1m', '5m', '15m'],
      series: [
        { name: 'load', data: [Number(load[0].toFixed(2)), Number(load[1].toFixed(2)), Number(load[2].toFixed(2))], color: '#4a90e2' },
      ],
    },
    {
      id: 'net-ips',
      type: 'infoList',
      title: 'Network (IPv4)',
      span: 6,
      items: ips.length ? ips.map((s) => {
        const [k, v] = s.split(': ');
        return { label: k, value: v };
      }) : [{ label: 'N/A', value: 'no external IPv4' }],
    },
    {
      id: 'openclaw-gateway',
      type: 'text',
      title: 'OpenClaw Gateway',
      span: 12,
      content: gw.ok ? gw.summary : `status 获取失败：${gw.summary}`,
    },
  ];

  return {
    title: 'AI 信息展示面板（真实数据）',
    description: `host=${os.hostname()} | updated=${new Date().toISOString()}`,
    theme: 'auto',
    refreshInterval: 10,
    layout: { columns: 12, gap: '1rem' },
    modules,
  };
}

function sendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  });
  res.end(body);
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let pathname = url.pathname;
  if (pathname === '/') pathname = '/index.html';

  // Prevent path traversal
  const safePath = path.normalize(pathname).replace(/^\.\.(\/|\\|$)/, '');
  const filePath = path.join(DIST_DIR, safePath);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = ext === '.html' ? 'text/html; charset=utf-8'
      : ext === '.js' ? 'text/javascript; charset=utf-8'
      : ext === '.css' ? 'text/css; charset=utf-8'
      : ext === '.json' ? 'application/json; charset=utf-8'
      : 'application/octet-stream';

    res.writeHead(200, {
      'content-type': contentType,
      // keep caching for assets; API uses no-store
      'cache-control': ext === '.html' ? 'no-store' : 'public, max-age=31536000, immutable',
    });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (url.pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, time: new Date().toISOString() });
    }

    if (url.pathname === '/api/dashboard' || url.pathname === '/data/dashboard.json') {
      const dash = await buildDashboard();
      return sendJson(res, 200, dash);
    }

    return serveStatic(req, res);
  } catch (e) {
    res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Server error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[ai-dashboard] serving ${DIST_DIR}`);
  console.log(`[ai-dashboard] http://${HOST}:${PORT}/`);
  console.log(`[ai-dashboard] API: http://${HOST}:${PORT}/api/dashboard`);
});
