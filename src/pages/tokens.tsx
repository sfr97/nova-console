import { useMemo, useState } from "react";
import { AlertTriangle, Check, Columns3, Copy, Ellipsis, Plus, Search } from "lucide-react";
import { Topbar } from "@/components/console/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { keys, protocols } from "@/data/demo";

const toneMap: Record<string, string> = {
  blue: "bg-blue-500",
  orange: "bg-orange-500",
  purple: "bg-violet-500",
  muted: "bg-zinc-400",
};

function CopyBtn({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1200);
      }}
      className="text-muted-foreground transition-colors hover:text-foreground"
      aria-label="复制"
    >
      {done ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
    </button>
  );
}

export default function TokensPage() {
  const [proto, setProto] = useState<string>(protocols[0].id);
  const active = useMemo(() => protocols.find((p) => p.id === proto)!, [proto]);
  const [on, setOn] = useState<Record<string, boolean>>(
    Object.fromEntries(keys.map((k) => [k.name, k.enabled])),
  );

  return (
    <>
      <Topbar
        title="API 密钥"
        actions={
          <Tabs defaultValue="keys">
            <TabsList>
              <TabsTrigger value="keys">密钥</TabsTrigger>
              <TabsTrigger value="quick">快速接入</TabsTrigger>
            </TabsList>
          </Tabs>
        }
      />

      <div className="flex flex-col gap-3 px-5 py-4">
        <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11.5px] text-amber-800">
          <AlertTriangle className="size-3.5" />
          密钥「sandbox」所在分组已停用，请先在按量付费页切换分组。
        </div>

        <Card>
          <CardHeader className="border-b py-0 pl-1">
            <Tabs value={proto} onValueChange={setProto}>
              <TabsList className="bg-transparent p-0">
                {protocols.map((p) => (
                  <TabsTrigger
                    key={p.id}
                    value={p.id}
                    className="rounded-none border-b-2 border-transparent px-3 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    {p.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <div className="ml-auto flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="hover:text-foreground">文档中心 ↗</span>
              <span className="hover:text-foreground">收起</span>
            </div>
          </CardHeader>
          <div className="grid grid-cols-1 divide-y md:grid-cols-[1.1fr_1fr_1fr] md:divide-x md:divide-y-0">
            {[
              { label: "SDK Base URL（含 /v1）", value: active.base, mono: true },
              { label: "请求端点", value: active.endpoint, mono: true },
              { label: "鉴权与常用客户端", value: `Authorization · ${active.clients}`, mono: false },
            ].map((cell) => (
              <div key={cell.label} className="px-4 py-3">
                <div className="text-[10.5px] text-muted-foreground">{cell.label}</div>
                <div className="mt-1 flex items-center gap-2">
                  <span className={cn("truncate text-[11.5px]", cell.mono && "font-mono")}>{cell.value}</span>
                  <CopyBtn text={cell.value} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-2 divide-x overflow-hidden rounded-xl border bg-card lg:grid-cols-4">
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">密钥总数</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">4</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">已启用</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">3</div>
            <div className="text-[10.5px] text-muted-foreground">1 个已停用</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">累计消费</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">¥81.08</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">本月新建</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">2</div>
          </div>
        </div>

        <Card>
          <CardHeader className="flex-wrap gap-2 border-b py-2">
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">
                  全部 <span className="font-mono text-[10.5px] opacity-60">4</span>
                </TabsTrigger>
                <TabsTrigger value="on">
                  已启用 <span className="font-mono text-[10.5px] opacity-60">3</span>
                </TabsTrigger>
                <TabsTrigger value="off">
                  已停用 <span className="font-mono text-[10.5px] opacity-60">1</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="ml-auto flex items-center gap-1.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="搜索密钥" className="h-7 w-40 pl-7 text-[12px]" />
              </div>
              <Button variant="outline" size="xs">
                <Columns3 className="size-3" /> 列
              </Button>
              <Button size="xs">
                <Plus className="size-3" /> 新建密钥
              </Button>
            </div>
          </CardHeader>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>API 密钥</TableHead>
                <TableHead>计费分组</TableHead>
                <TableHead>已用 / 预算</TableHead>
                <TableHead>模型范围</TableHead>
                <TableHead>最近使用</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="w-8" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {keys.map((k) => (
                <TableRow key={k.name}>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12.5px] font-medium">{k.name}</span>
                      <Badge variant="muted" className="font-normal">
                        {k.note}
                      </Badge>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 font-mono text-[10.5px] text-muted-foreground">
                      {k.secret} <CopyBtn text={k.secret} />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <span className={cn("size-1.5 rounded-full", toneMap[k.groupTone])} />
                      <span className="text-[12px]">{k.group}</span>
                    </div>
                    <div className="mt-0.5 text-[10.5px] text-muted-foreground">
                      {k.warn ? <span className="text-amber-600">{k.warn}</span> : "平台线路组"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="tabular font-mono text-[11.5px]">{k.used}</div>
                    <div className="text-[10.5px] text-muted-foreground">{k.budget}</div>
                  </TableCell>
                  <TableCell className="text-[12px] text-muted-foreground">{k.scope}</TableCell>
                  <TableCell className="tabular font-mono text-[11px] text-muted-foreground">{k.lastUsed}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={on[k.name]}
                        onCheckedChange={(v) => setOn({ ...on, [k.name]: v })}
                      />
                      <span className="text-[11px] text-muted-foreground">{on[k.name] ? "已启用" : "已停用"}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <Ellipsis className="size-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </>
  );
}
