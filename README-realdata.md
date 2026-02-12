# ai-dashboard（真实数据版）

## 目标
把原本 `public/data/dashboard.json` 的示例数据替换为**实时生成的系统状态**，并保证在局域网访问时也能稳定刷新。

## 做法
- 前端改为默认拉取：`/api/dashboard`（自动加 `?t=<timestamp>` 防缓存）
- 新增一个极简 Node HTTP Server：
  - 静态托管 `dist/`
  - 提供 API：
    - `GET /api/dashboard`（返回真实数据 DashboardConfig）
    - `GET /api/health`
  - 兼容旧路径：`/data/dashboard.json` 也返回实时数据

## 启动
先构建：
```bash
npm run build
```

局域网启动（监听 0.0.0.0:4173）：
```bash
npm run serve:lan
```

访问：
- Web: `http://<LAN_IP>:4173/`
- API: `http://<LAN_IP>:4173/api/dashboard`

## 数据来源
- CPU：用 `os.loadavg()[0] / cpuCount` 作为粗略 CPU 繁忙度百分比（不需要特权，稳定但不等价于“真实 CPU%”）
- 内存：`os.totalmem / os.freemem`
- 磁盘：`df -k /`
- OpenClaw：`openclaw gateway status`（best-effort）

## 注意
- 这是局域网服务：任何同网段设备都能访问到展示的数据。
- 如果要展示更敏感内容（keys/钱包/内部日志），必须加访问控制（例如仅 127.0.0.1、或加 basic auth、或放 Tailscale 并限制 ACL）。
