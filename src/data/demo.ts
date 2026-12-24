export type RequestRow = {
  time: string;
  status: "ok" | "err";
  model: string;
  group: string;
  key: string;
  tokens: number;
  latency: number;
  cost: number;
};

export const series = [
  6, 9, 7, 14, 22, 18, 26, 31, 24, 38, 46, 41, 52, 61, 57, 49, 44, 58, 66, 72, 61, 54, 47, 39,
];

export const summary = {
  balance: 128.6,
  reserved: 1.42,
  weekCost: 3.42,
  weekCalls: 1284,
  requests: 1284,
  ok: 1274,
  fail: 10,
  successRate: 99.2,
  tokens: 2_436_780,
  promptTokens: 1_812_450,
  completionTokens: 624_330,
  avgLatency: 1.82,
};

export const requests: RequestRow[] = [
  { time: "12-24 09:12:41", status: "ok", model: "muse-spark-1.3", group: "首选机房", key: "prod-main", tokens: 8421, latency: 1.64, cost: 0.0412 },
  { time: "12-24 09:11:08", status: "ok", model: "gpt-6-astra", group: "首选机房", key: "prod-main", tokens: 15230, latency: 2.31, cost: 0.0684 },
  { time: "12-24 09:07:55", status: "err", model: "claude-opus-5.5", group: "备选机房", key: "cli-dev", tokens: 0, latency: 0.84, cost: 0 },
  { time: "12-24 09:05:12", status: "ok", model: "deepseek-v4.1", group: "超低倍率", key: "batch-job", tokens: 22140, latency: 1.12, cost: 0.0087 },
  { time: "12-24 09:02:37", status: "ok", model: "muse-ember-1.1", group: "超低倍率", key: "batch-job", tokens: 5108, latency: 0.61, cost: 0.0021 },
  { time: "12-24 08:58:20", status: "ok", model: "gemini-4-pro", group: "官方资源", key: "prod-main", tokens: 9740, latency: 2.86, cost: 0.0931 },
  { time: "12-24 08:54:03", status: "ok", model: "qwen-4-max", group: "首选机房", key: "cli-dev", tokens: 6620, latency: 1.47, cost: 0.0318 },
  { time: "12-24 08:49:44", status: "ok", model: "muse-spark-1.3", group: "首选机房", key: "prod-main", tokens: 11850, latency: 1.92, cost: 0.0576 },
];

export type KeyRow = {
  name: string;
  secret: string;
  group: string;
  groupTone: "blue" | "orange" | "purple" | "muted";
  note: string;
  used: string;
  budget: string;
  scope: string;
  lastUsed: string;
  enabled: boolean;
  warn?: string;
};

export const keys: KeyRow[] = [
  { name: "prod-main", secret: "sk-x385d…d229", group: "首选机房", groupTone: "blue", note: "线上业务", used: "¥68.4210", budget: "预算 ¥200", scope: "全部模型", lastUsed: "2026-12-24 09:12", enabled: true },
  { name: "cli-dev", secret: "sk-a8bd9…ff24", group: "备选机房", groupTone: "orange", note: "本地编码", used: "¥12.1804", budget: "不限预算", scope: "全部模型", lastUsed: "2026-12-24 08:54", enabled: true },
  { name: "batch-job", secret: "sk-9a27f…67c7", group: "超低倍率", groupTone: "purple", note: "离线批处理", used: "¥0.4821", budget: "预算 ¥50", scope: "指定模型", lastUsed: "2026-12-24 09:05", enabled: true },
  { name: "sandbox", secret: "sk-ac384…fbcb", group: "官方资源", groupTone: "muted", note: "试用账号", used: "¥0", budget: "不限预算", scope: "全部模型", lastUsed: "—", enabled: false, warn: "该分组已停用，请切换分组" },
];

export type GroupRow = {
  name: string;
  order: number;
  models: number;
  boundKeys: number;
  rate: string;
  disabled?: boolean;
};

export const groups: GroupRow[] = [
  { name: "首选机房", order: 1, models: 6, boundKeys: 2, rate: "1.0x" },
  { name: "备选机房", order: 2, models: 4, boundKeys: 1, rate: "1.2x" },
  { name: "官方资源", order: 3, models: 3, boundKeys: 1, rate: "1.6x" },
  { name: "超低倍率", order: 4, models: 2, boundKeys: 1, rate: "0.3x", disabled: true },
];

export const modelUsage = [
  { model: "muse-spark-1.3", calls: 486, share: 37.8 },
  { model: "gpt-6-astra", calls: 312, share: 24.3 },
  { model: "deepseek-v4.1", calls: 268, share: 20.9 },
  { model: "claude-opus-5.5", calls: 141, share: 11.0 },
  { model: "其他", calls: 77, share: 6.0 },
];

export const bills = [
  { time: "2026-12-24 09:12", type: "消费", amount: -0.0412, balance: 128.6, note: "muse-spark-1.3 · prod-main" },
  { time: "2026-12-23 22:40", type: "充值", amount: 100, balance: 128.64, note: "支付宝 · 赠 10" },
  { time: "2026-12-23 18:02", type: "消费", amount: -2.8841, balance: 28.64, note: "gpt-6-astra · 批量" },
  { time: "2026-12-22 11:15", type: "退款", amount: 5, balance: 31.52, note: "上游赔付 · 工单 #2841" },
];

export const protocols = [
  { id: "openai", label: "OpenAI", base: "https://api.nova.example/v1", endpoint: "POST /v1/chat/completions", clients: "Cursor / Cline / Cherry Studio" },
  { id: "responses", label: "Responses", base: "https://api.nova.example/v1", endpoint: "POST /v1/responses", clients: "Codex / openai-node ≥5" },
  { id: "anthropic", label: "Anthropic", base: "https://api.nova.example", endpoint: "POST /v1/messages", clients: "Claude Code / Anthropic SDK" },
  { id: "gemini", label: "Gemini", base: "https://api.nova.example", endpoint: "POST /v1beta/models/{model}:generateContent", clients: "Gemini CLI / google-genai" },
] as const;
