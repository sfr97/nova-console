import { useState } from "react";
import { Play, Send, Trash2 } from "lucide-react";
import { Topbar } from "@/components/console/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

const models = ["muse-spark-1.3", "gpt-6-astra", "claude-opus-5.5", "deepseek-v4.1", "gemini-4-pro"];
const groups = ["首选机房", "备选机房", "官方资源", "超低倍率"];

export default function PlaygroundPage() {
  const [model, setModel] = useState(models[0]);
  const [group, setGroup] = useState(groups[0]);
  const [stream, setStream] = useState(true);
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const send = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setOutput(null);
    // 模板里用假数据演示流式输出的观感，接真实后端时替换成 fetch + SSE
    const demo = `这是一段演示输出。真实部署时，这里由 /v1/chat/completions 的流式响应逐字填充。\n\n当前模型：${model}\n计费分组：${group}\n输入：${prompt.slice(0, 40)}`;
    let i = 0;
    const timer = setInterval(() => {
      i += 3;
      setOutput(demo.slice(0, i));
      if (i >= demo.length) {
        clearInterval(timer);
        setLoading(false);
      }
    }, 18);
  };

  return (
    <>
      <Topbar
        title="训练场"
        actions={
          <Button variant="outline" size="sm" className="h-7">
            <Trash2 className="size-3.5" /> 清空历史
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-3 px-5 py-4 xl:grid-cols-[1fr_280px]">
        <Card className="flex min-h-[520px] flex-col">
          <CardHeader className="border-b py-2.5">
            <CardTitle>对话</CardTitle>
            <div className="ml-auto flex items-center gap-2 text-[11.5px] text-muted-foreground">
              <Switch checked={stream} onCheckedChange={setStream} />
              流式
            </div>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col justify-end gap-3 pt-3">
            <div className="flex-1 space-y-3 overflow-auto scrollbar-thin">
              {!output && !loading && (
                <div className="flex h-full flex-col items-center justify-center gap-1 text-[11.5px] text-muted-foreground">
                  <Play className="size-4" strokeWidth={1.5} />
                  发一条消息试试：会显示首字延迟、Token 与本次费用
                </div>
              )}
              {output && (
                <div className="max-w-[85%] rounded-lg bg-muted/60 px-3 py-2 text-[12.5px] leading-relaxed">
                  {output}
                  {loading && <span className="ml-0.5 inline-block h-3 w-[2px] animate-pulse bg-foreground align-middle" />}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="输入内容，回车发送"
                className="h-9"
              />
              <Button onClick={send} disabled={loading} className="shrink-0">
                <Send className="size-3.5" /> 发送
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-3">
          <Card>
            <CardHeader className="border-b py-2.5">
              <CardTitle>参数</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2.5 pt-3 text-[11.5px]">
              <label className="flex flex-col gap-1">
                <span className="text-muted-foreground">模型</span>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="h-8 rounded-md border bg-background px-2 font-mono text-[11.5px]"
                >
                  {models.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-muted-foreground">计费分组</span>
                <select
                  value={group}
                  onChange={(e) => setGroup(e.target.value)}
                  className="h-8 rounded-md border bg-background px-2 text-[11.5px]"
                >
                  {groups.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </label>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">温度</span>
                <span className="tabular font-mono">0.7</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">最大输出</span>
                <span className="tabular font-mono">4096</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b py-2.5">
              <CardTitle>本次用量</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 pt-3 text-[11.5px]">
              <Row k="首字延迟" v={output ? "0.62s" : "—"} />
              <Row k="总耗时" v={output ? "2.14s" : "—"} />
              <Row k="输入 Token" v={output ? "128" : "0"} />
              <Row k="输出 Token" v={output ? "386" : "0"} />
              <div className="flex items-center justify-between border-t pt-2">
                <span className="text-muted-foreground">本次费用</span>
                <span className="tabular font-mono">¥0.0031</span>
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <Badge variant="success">分组可用</Badge>
                <Badge variant="muted">{group}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{k}</span>
      <span className="tabular font-mono">{v}</span>
    </div>
  );
}
