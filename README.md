# Nova Console · 中转站用户中心

基于 **shadcn/ui** 的 AI 中转站（API 聚合网关）用户中心前端模板。侧栏 + 顶栏的 SaaS 后台结构，七个页面覆盖真实运营会用到的最小闭环：概览、用量、训练场、API 密钥、按量付费、钱包与账单、团队。

界面语言参考了商业白牌中转站的做法（信息密度高、留白足、KPI 横条 + 空态友好），但**代码、文案、品牌全部自行编写**，不包含任何第三方站点的素材或标识。

## 技术栈

| 层 | 选型 |
|---|---|
| 构建 | Vite 5 + TypeScript 5 |
| 视图 | React 18 |
| 样式 | Tailwind CSS 3 + shadcn/ui 设计令牌（CSS 变量） |
| 组件 | shadcn/ui 源码内联（Radix UI 原语 + CVA） |
| 图标 | lucide-react |
| 路由 | react-router-dom（HashRouter，静态托管不用改 Nginx rewrite） |

## 快速开始

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 产物在 dist/
npm run preview  # 本地预览构建产物
```

## 目录结构

```
src/
├─ components/
│  ├─ ui/                  # shadcn/ui 组件源码（button/card/tabs/switch/table/…）
│  └─ console/             # 业务外壳：sidebar / topbar / stat / chart / layout
├─ pages/                  # 七个页面，与侧栏一一对应
├─ data/demo.ts            # 演示数据，接真实接口时整体替换
└─ lib/utils.ts            # cn() / 金额 / 大数格式化
```

新增 shadcn 组件（推荐用 CLI，保持与上游一致）：

```bash
npx shadcn@latest add dropdown-menu
```

本项目里的 `components/ui/*` 就是 CLI 生成的那份代码，可以直接被 CLI 覆盖升级。

## 接真实后端（New API）

前端只消费 `data/demo.ts` 里的结构，把这一层换成请求即可。New API 的接口对应关系：

| 页面 | New API 接口 |
|---|---|
| 概览 / 用量 | `GET /api/user/self`、`GET /api/log/self?type=0`、`GET /api/data/self` |
| API 密钥 | `GET /api/token/`、`POST /api/token/`、`PUT /api/token/`、`DELETE /api/token/:id` |
| 按量付费 | `GET /api/user/groups`、`GET /api/pricing` |
| 钱包与账单 | `GET /api/user/topup/self`、`GET /api/user/aff` |
| 团队 | New API 无原生团队模型，需自建或用其「用户组 + 额度」近似 |

鉴权走浏览器 Cookie（`session`）即可；如果要做前后端分离，建议把用户态接口放到同域反代下，避免 CORS 与 Cookie 跨域问题。

密钥列表里的 `sk-xxxx…yyyy` 只在创建时完整返回一次，之后一律脱敏展示——模板里也是这么处理的。

## 演示数据说明

`src/data/demo.ts` 里的余额、Token、账单全部是编造的演示值，不对应任何真实账号。上线前务必删除或替换。

## 许可

MIT
