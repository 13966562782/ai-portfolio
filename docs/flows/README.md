# 项目流程图

使用 [archify](https://github.com/tt-a1i/archify) 工作流 v2 制作，结合王宇畅简历中的项目背景和提供的四张流程图。全部按业务视角重绘：用户诉求、业务分支、判断规则、处理结果与服务闭环。说明卡片呈现项目背景、业务规则和业务价值，不展示技术实现链路。毕业设计按简历中的辅助识别使用场景补充，未增加临床诊断或治疗流程。未运行原业务系统。

网站入口：每个项目卡片的“查看项目详情 → 查看流程图 → 体验 Demo”；流程图在站内大弹窗中嵌入展示，不跳转、不新开标签页。详情弹窗另有完整流程图入口，关闭后返回详情。支持关闭按钮、Escape 和点击遮罩关闭，并恢复入口焦点。

| 项目 | 页面 | 可编辑规格 |
| --- | --- | --- |
| 医疗多 Agent | /flows/hospital.html | hospital.json |
| 草本通 | /flows/herbs.html | herbs.json |
| MewHelp | /flows/commerce.html | commerce.json |
| 企知云枢 | /flows/enterprise.html | enterprise.json |
| 毕业设计 | /flows/research.html | research.json |

所有页面自包含，内置缩放、搜索、节点聚焦、明暗主题与导出，不需要外部 CDN。交互业务流程图使用 `public/flows/*.html`，原有 SVG 仅为历史资源。

## 再生成

修改 `scripts/business-flows.mjs` 中的业务活动和结构，然后运行 `node scripts/create-flow-specs.mjs`。设置 `ARCHIFY` 为本机技能根目录后，逐图执行：

```powershell
node "$env:ARCHIFY/bin/archify.mjs" validate workflow docs/flows/hospital.json --quality showcase --json
node "$env:ARCHIFY/bin/archify.mjs" deliver workflow docs/flows/hospital.json public/flows/hospital.html --quality showcase --json
node "$env:ARCHIFY/bin/archify.mjs" visual-check public/flows/hospital.html --json
```

校验通过后不要手动编辑 HTML。重新生成后的浏览器检查侧文件可归档到 `docs/flows/evidence`，不作为网站公开资源发布。

## 验证记录

五张图均通过 showcase 9/9 检查，0 错误、0 警告。`delivery-receipts.json` 保存每张规格和 HTML 的 SHA-256、字节数与验收结果。

自动浏览器检查：1440×900、1600×1000、1920×1080、2048×1320 均无页面溢出；明暗主题截图及原始浏览器测量记录见 `evidence/`。浏览器检查状态 passed；另已对五张图的明暗主题截图完成目视检查，visual_review passed。两者为独立检查。
