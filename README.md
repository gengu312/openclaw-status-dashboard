# openclaw-status-dashboard

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/Docs-English-2563EB?style=flat-square" alt="English" /></a>
  <a href="./README.zh-CN.md"><img src="https://img.shields.io/badge/%E6%96%87%E6%A1%A3-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-64748B?style=flat-square" alt="简体中文" /></a>
</p>

A lightweight LAN dashboard for OpenClaw + macOS host stats.

## What it does
- Serves a beautiful dashboard UI (Vite/React + shadcn/ui)
- Provides a local API endpoint that returns *real* host metrics as JSON
  - CPU (loadavg proxy)
  - Memory
  - Disk (`df /`)
  - Network IPv4 addresses
  - OpenClaw gateway status (ANSI-stripped)

## Run (LAN)

```bash
cd <project-dir> # e.g. /Users/gzh/.openclaw/workspace/projects/ai-dashboard
npm install
npm run build

# start daemon (detached)
HOST=0.0.0.0 PORT=4173 node server/daemon.mjs start

# check
node server/daemon.mjs status
```

Open:
- http://127.0.0.1:4173/
- http://<LAN_IP>:4173/

API:
- /api/health
- /api/dashboard

## Notes
- This is a LAN service: anyone on the same network can view the dashboard.
- If you add sensitive data, consider access control (Tailscale ACL / auth).
