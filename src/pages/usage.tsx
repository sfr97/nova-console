import { Download, Filter, Plus, Save } from "lucide-react";
import { Topbar } from "@/components/console/topbar";
import { Stat } from "@/components/console/stat";
import { AreaChart } from "@/components/console/chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { compact, cny } from "@/lib/utils";
import { requests, series, summary } from "@/data/demo";

const filters = [
  { label: "请求", n: summary.requests },
  { label: "模型", n: 6 },
  { label: "密钥", n: 3 },
  { label: "分组", n: 4 },
];

export default function UsagePage() {
  return (
    <>
      <Topbar
        title="用量"
        actions={
          <>
            <Button variant="outline" size="sm" className="h-7">
              近 7 天
            </Button>
            <Button variant="outline" size="sm" className="h-7">
              <Download className="size-3.5" /> 导出 CSV
            </Button>
            <Button size="sm" className="h-7">
              <Save className="size-3.5" /> 保存视图
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-3 px-5 py-4">
        <Card>
          <CardHeader className="flex-wrap gap-2 border-b py-2">
            <Button variant="outline" size="xs" className="border-dashed">
              <Plus className="size-3" /> 添加筛选
            </Button>
            {filters.map((f) => (
              <Button key={f.label} variant="outline" size="xs">
                {f.label} <span className="tabular font-mono text-[10.5px] text-muted-foreground">{f.n}</span>
              </Button>
            ))}
            <div className="ml-auto flex items-center gap-3 text-[11px] text-muted-foreground">
              <span>成功率 {summary.successRate}%</span>
              <span>Token {compact(summary.tokens)}</span>
              <span>费用 {cny(summary.weekCost)}</span>
              <span>平均耗时 {summary.avgLatency}s</span>
            </div>
          </CardHeader>

          <div className="grid grid-cols-2 divide-x border-b lg:grid-cols-6">
            <Stat label="请求" value={summary.requests.toLocaleString()} />
            <Stat label="模型" value="6" />
            <Stat label="密钥" value="3" />
            <Stat label="分组" value="4" />
            <Stat label="成功率" value={`${summary.successRate}%`} />
            <Stat label="平均耗时" value={summary.avgLatency.toFixed(2)} unit="s" />
          </div>

          <CardHeader className="py-2">
            <Tabs defaultValue="bar">
              <TabsList>
                <TabsTrigger value="bar">柱状</TabsTrigger>
                <TabsTrigger value="line">折线</TabsTrigger>
                <TabsTrigger value="rank">排行</TabsTrigger>
                <TabsTrigger value="heat">热力</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="ml-auto flex items-center gap-1 text-[11.5px] text-muted-foreground">
              <span className="rounded px-2 py-1 hover:bg-accent">指标 请求数</span>
              <span className="rounded px-2 py-1 hover:bg-accent">拆分 模型</span>
              <span className="rounded px-2 py-1 hover:bg-accent">粒度 小时</span>
              <span className="rounded px-2 py-1 hover:bg-accent">最多 5</span>
            </div>
          </CardHeader>
          <CardContent className="pl-9 pb-3">
            <AreaChart data={series} height={170} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b py-2.5">
            <span className="text-[11.5px] text-muted-foreground">
              <span className="text-foreground">{requests.length}</span> 条请求 · 第 1 / 1 页
            </span>
            <div className="ml-auto flex items-center gap-1 text-muted-foreground">
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <Filter className="size-3.5" />
              </Button>
              <span className="text-[11.5px]">‹</span>
              <span className="text-[11.5px]">›</span>
            </div>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>时间</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>模型</TableHead>
                <TableHead>分组</TableHead>
                <TableHead>密钥</TableHead>
                <TableHead className="text-right">Token</TableHead>
                <TableHead className="text-right">耗时</TableHead>
                <TableHead className="text-right">费用</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((r) => (
                <TableRow key={r.time}>
                  <TableCell className="tabular font-mono text-[11.5px] text-muted-foreground">{r.time}</TableCell>
                  <TableCell>
                    {r.status === "ok" ? <Badge variant="success">200</Badge> : <Badge variant="warning">429</Badge>}
                  </TableCell>
                  <TableCell className="font-mono text-[11.5px]">{r.model}</TableCell>
                  <TableCell className="text-muted-foreground">{r.group}</TableCell>
                  <TableCell className="font-mono text-[11.5px] text-muted-foreground">{r.key}</TableCell>
                  <TableCell className="tabular text-right font-mono text-[11.5px]">{compact(r.tokens)}</TableCell>
                  <TableCell className="tabular text-right font-mono text-[11.5px]">{r.latency.toFixed(2)}s</TableCell>
                  <TableCell className="tabular text-right font-mono text-[11.5px]">¥{r.cost.toFixed(4)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </>
  );
}
