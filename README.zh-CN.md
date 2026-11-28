# openclaw-status-dashboard

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/Docs-English-64748B?style=flat-square" alt="English" /></a>
  <a href="./README.zh-CN.md"><img src="https://img.shields.io/badge/%E6%96%87%E6%A1%A3-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-2563EB?style=flat-square" alt="简体中文" /></a>
</p>

面向 OpenClaw 与 macOS 主机状态的轻量级局域网监控面板。

## 功能概览
- 提供美观的仪表盘界面（基于 Vite/React + shadcn/ui）
- 提供本地 API 端点，以 JSON 格式返回**真实**主机指标：
  - CPU（基于 `loadavg` 负载估算）
  - 内存（Memory）
  - 磁盘空间（`df /`）
  - 网络 IPv4 地址
  - OpenClaw 网关运行状态（自动剥离 ANSI 转义序列）

## 启动运行（局域网 LAN）

```bash
cd <project-dir> # 例如 /Users/gzh/.openclaw/workspace/projects/ai-dashboard
npm install
npm run build

# 后台启动守护进程（detached）
HOST=0.0.0.0 PORT=4173 node server/daemon.mjs start

# 查看运行状态
node server/daemon.mjs status
```

浏览器打开：
- http://127.0.0.1:4173/
- http://<LAN_IP>:4173/

API 端点：
- /api/health
- /api/dashboard

## 注意事项
- 本服务默认在局域网内开放：同一局域网中的任何设备均可查看仪表盘。
- 若后续接入敏感数据，请考虑增加访问控制（如 Tailscale ACL 或身份认证）。
