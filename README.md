# openclaw-status-dashboard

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
cd /Users/gzh/.openclaw/workspace/projects/ai-dashboard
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
