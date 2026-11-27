# 王宇畅 · AI 开发作品集

前端使用 React + TypeScript + Vite，保留原网站布局、文案、项目流程图及交互。后端使用 Python + FastAPI，为五个项目分别预留 Demo 接口。当前 Demo 页面显示“开发中”，接口返回 HTTP 501，尚未接入模型或实际业务。

## 目录与日常修改

| 位置 | 修改内容 |
| --- | --- |
| `src/data/profile.ts` | 姓名、介绍、邮箱、导航、工作与教育经历 |
| `src/data/projects.json` | 五个项目的标题、说明、标签、职责和评测结果；`flow` 是稳定的项目标识 |
| `src/data/skills.json` | 技能列表 |
| `src/data/demoCases.json` | 首页预设工作流演示内容 |
| `src/styles/theme.css` | 全站颜色、字体等主题变量 |
| `src/styles/site.css` | 页面布局与组件样式 |
| `public/flows/` | 项目流程图，文件名对应项目 `flow` |
| `src/demos/{项目标识}.tsx` | 各项目独立 Demo 界面 |
| `src/api/client.ts` | 前端统一请求函数 `runDemo`，处理错误和取消请求 |
| `backend/app/demos/{项目标识}.py` | 各项目独立后端处理逻辑 |
| `backend/worker.py` | Cloudflare Python Worker 入口 |

首页项目资料随前端一起发布，不依赖后端可用性。项目详情保留原来的弹窗形式。五个 Demo 页面分别位于 `/demos/hospital`、`/demos/herbs`、`/demos/commerce`、`/demos/enterprise`、`/demos/research`，使用按需加载，支持直接访问与刷新。

## 本地运行

需要 Node.js 22.12+、uv。后端 Python 依赖要求 3.13+，uv 会选择适用的解释器。Worker 工具要求 uv 0.13.4+，项目开发依赖已包含适用版本，无需修改系统安装。

在仓库根目录启动前端：

```powershell
npm ci
npm run dev
```

在第二个终端启动后端：

```powershell
cd backend
uv sync --locked
uv run uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

访问 `http://127.0.0.1:5173`。Vite 将 `/api` 代理到本地后端。接口文档在 `http://127.0.0.1:8000/api/docs`，健康检查为 `/api/health`。

也可在 `backend/` 中执行 `uv run pywrangler dev` 验证 Cloudflare 运行时；其默认端口为 8787，与上面的 Uvicorn 运行方式分开使用。

## Demo 接口约定

每个项目都有独立的 POST 接口：

| 项目 | 路径 |
| --- | --- |
| 医疗智能体 | `/api/projects/hospital/demo` |
| 中医药知识图谱 | `/api/projects/herbs/demo` |
| 电商客服 | `/api/projects/commerce/demo` |
| 企业知识中枢 | `/api/projects/enterprise/demo` |
| 毕业设计 | `/api/projects/research/demo` |

请求体统一为 `{"input":"用户输入"}`。输入须为 1–4000 个字符且不能全为空白，校验失败返回 422。

尚未实现时返回 HTTP 501：

```json
{
  "detail": {
    "code": "DEMO_NOT_IMPLEMENTED",
    "message": "该项目的 Demo 正在开发中，暂未开放在线体验。",
    "project_id": "hospital"
  }
}
```

后续接入时，在对应 Python 模块中替换 `not_implemented(...)`，返回 `DemoResponse(project_id="hospital", output="实际结果")`。在对应 React Demo 组件中编写交互，调用 `runDemo('hospital', input)`。若未来需要上传文件、流式输出或不同字段，可为该项目扩展独立的数据模型与前端请求函数。

## Cloudflare 部署

### 前端：保留现有 Pages + GitHub 自动部署

在**推送改造代码之前**，打开现有 Pages 项目的 Settings → Builds & deployments，将配置更新为：

| 配置 | 值 |
| --- | --- |
| 仓库根目录 | 保持现有仓库根目录（留空或 `/`） |
| 构建命令 | `npm run build` |
| 构建输出目录 | `dist` |
| Node.js | `.node-version` 指定 22.16.0；若控制台显式设置 `NODE_VERSION`，使用相同版本或更新的兼容版本 |
| 环境变量 | `VITE_API_BASE_URL=https://api.wangyuchang.icu` |

继续使用现有生产分支与 `wangyuchang.icu` 自定义域名。Pages 从仓库的 lockfile 安装依赖并执行构建；`public/_redirects` 随构建复制到 `dist`，支持 Demo 页面刷新。

后端尚未部署不影响首页与“开发中”页面。Preview 环境若接入单独的测试 API，可设置对应的 `VITE_API_BASE_URL`，并在后端 CORS 白名单中添加其**准确** Pages 预览域名。

### 后端：新增 Python Worker

后端不能通过现有静态 Pages 构建直接启动 Uvicorn，单独部署为 Cloudflare Python Worker。`backend/wrangler.jsonc` 已配置 Worker 名称及 `api.wangyuchang.icu` 自定义域名；部署账号需拥有该 Cloudflare zone 的权限，确认该子域名未被其他服务使用。

在 `backend/` 运行：

```powershell
uv sync --locked
uv run pywrangler login
uv run pywrangler deploy
```

Worker 使用平台提供的 ASGI 适配器。普通 Python/Uvicorn 与 Worker 共用 `app.main:app`，无需重写业务路由。CORS 已允许正式网站域名及本地开发来源。

可选：仓库提供手动执行的 GitHub Actions `Deploy backend` 工作流。添加 GitHub 仓库 Secrets：`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`，再从 Actions 手动触发。Token 需具有 Worker 部署及自定义域名所需的账户/zone 权限。前端继续走 Pages 原有自动部署，不受此工作流影响。

部署后检查：

1. `https://wangyuchang.icu` 的项目筛选、详情弹窗、工作流及五个 Demo 入口。
2. 直接打开并刷新 `https://wangyuchang.icu/demos/hospital`。
3. `https://api.wangyuchang.icu/api/health` 返回 `{"status":"ok"}`。
4. 向五个 Demo 接口发送有效 JSON，确认当前返回 501“开发中”。

需要回退时，在 Pages 控制台回滚到上一份成功部署；源码可通过 Git 历史恢复。

## 验证

```powershell
npm run build
npx playwright install chromium
npm run test:e2e
cd backend
uv run python -m unittest discover -s tests -v
```

前端测试覆盖桌面及手机的项目筛选、弹窗关闭与焦点恢复、流程演示、五个 Demo 跳转/刷新、无效地址和横向溢出。后端测试覆盖所有接口、输入校验、CORS 与 OpenAPI 契约。

## 参考

- [Cloudflare Python Workers / FastAPI](https://developers.cloudflare.com/workers/languages/python/packages/fastapi/)
- [Cloudflare Pages 构建配置](https://developers.cloudflare.com/pages/configuration/build-configuration/)

架构取舍：保留 Pages 的静态前端发布方式，将 Python API 独立部署。当前无需数据库；各项目逻辑独立，后续按实际 Demo 的依赖选择 Workers 支持的包或外部服务。
