import { Link } from "react-router-dom";
import { ArrowRight, Cpu, HardDrive, Timer, Zap } from "lucide-react";
import { Topbar } from "@/components/console/topbar";
import { Stat, StatRow } from "@/components/console/stat";
import { AreaChart } from "@/components/console/chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { compact, cny } from "@/lib/utils";
import { modelUsage, requests, series, summary } from "@/data/demo";

export default function OverviewPage() {
  return (
    <>
      <Topbar
        title="概览"
        actions={
          <>
            <Tabs defaultValue="stat">
              <TabsList>
                <TabsTrigger value="stat">统计</TabsTrigger>
                <TabsTrigger value="live">实时</TabsTrigger>
              </TabsList>
            </Tabs>
            <Button variant="outline" size="sm" className="h-7">
              近 7 天
            </Button>
            <Button size="sm" className="h-7">
              + 新建密钥
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-3 px-5 py-4">
        <Card className="flex flex-wrap items-center gap-3 px-4 py-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback>宋</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-1.5 text-[13px] font-medium">
              小宋 <span className="text-[11px] font-normal text-muted-foreground">@admin</span>
            </div>
            <div className="text-[11px] text-muted-foreground">已启用 3 把密钥 · 今日消费 {cny(0.41)}</div>
          </div>
          <div className="ml-auto flex flex-wrap gap-1.5">
            <Button variant="outline" size="xs">
              订阅套餐
            </Button>
            <Button variant="outline" size="xs">
              训练场
            </Button>
            <Button variant="outline" size="xs">
              账户与安全
            </Button>
          </div>
        </Card>

        <StatRow>
          <Stat label="可用余额" value={cny(summary.balance)} hint={`在途预留 ${cny(summary.reserved)}`} />
          <Stat label="近 7 天消费" value={cny(summary.weekCost)} hint={`计费 ${summary.weekCalls} 次`} />
          <Stat label="请求数" value={summary.requests.toLocaleString()} hint={`成功 ${summary.ok} · 失败 ${summary.fail}`} />
          <Stat label="成功率" value={`${summary.successRate}%`} hint="参数错误 6 · 超时 4" />
          <Stat label="Token" value={compact(summary.tokens)} hint={`输入 ${compact(summary.promptTokens)} · 输出 ${compact(summary.completionTokens)}`} />
          <Stat label="平均耗时" value={summary.avgLatency.toFixed(2)} unit="s" hint="含排队与首字" />
        </StatRow>

        <Card>
          <CardHeader className="border-b py-2.5">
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
          <CardContent className="pl-9 pt-4">
            <AreaChart data={series} />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.65fr_1fr]">
          <Card>
            <CardHeader className="border-b py-2.5">
              <CardTitle>最近请求</CardTitle>
              <Link to="/console/usage" className="ml-auto flex items-center gap-0.5 text-[11.5px] text-muted-foreground hover:text-foreground">
                全部请求 <ArrowRight className="size-3" />
              </Link>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>时间</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>模型</TableHead>
                  <TableHead>密钥</TableHead>
                  <TableHead className="text-right">Token</TableHead>
                  <TableHead className="text-right">费用</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.slice(0, 6).map((r) => (
                  <TableRow key={r.time}>
                    <TableCell className="tabular font-mono text-[11.5px] text-muted-foreground">{r.time}</TableCell>
                    <TableCell>
                      {r.status === "ok" ? (
                        <Badge variant="success">成功</Badge>
                      ) : (
                        <Badge variant="warning">失败</Badge>
                      )}
                    </TableCell>
                    <TableCell className="font-mono text-[11.5px]">{r.model}</TableCell>
                    <TableCell className="text-muted-foreground">{r.key}</TableCell>
                    <TableCell className="tabular text-right font-mono text-[11.5px]">{compact(r.tokens)}</TableCell>
                    <TableCell className="tabular text-right font-mono text-[11.5px]">¥{r.cost.toFixed(4)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          <div className="flex flex-col gap-3">
            <Card>
              <CardHeader className="border-b py-2.5">
                <CardTitle>常用模型</CardTitle>
                <Link to="/console/usage" className="ml-auto text-[11.5px] text-muted-foreground hover:text-foreground">
                  全部 ↗
                </Link>
              </CardHeader>
              <CardContent className="flex flex-col gap-2.5 pt-3">
                {modelUsage.map((m) => (
                  <div key={m.model} className="flex items-center gap-2">
                    <Cpu className="size-3.5 text-muted-foreground" strokeWidth={1.6} />
                    <span className="w-[110px] truncate font-mono text-[11.5px]">{m.model}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary/70" style={{ width: `${m.share}%` }} />
                    </div>
                    <span className="tabular w-9 text-right font-mono text-[10.5px] text-muted-foreground">{m.share}%</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="border-b py-2.5">
                <CardTitle>线路健康</CardTitle>
                <span className="ml-auto text-[11.5px] text-muted-foreground">近 15 分钟</span>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-2 pt-3">
                {[
                  { icon: Zap, k: "首选机房", v: "99.8%", d: "延迟 1.62s" },
                  { icon: HardDrive, k: "备选机房", v: "99.1%", d: "延迟 2.10s" },
                  { icon: Timer, k: "官方资源", v: "98.4%", d: "延迟 2.86s" },
                  { icon: Cpu, k: "超低倍率", v: "已停用", d: "0.3x 倍率" },
                ].map((x) => (
                  <div key={x.k} className="rounded-lg border px-2.5 py-2">
                    <div className="flex items-center gap-1 text-[10.5px] text-muted-foreground">
                      <x.icon className="size-3" strokeWidth={1.6} /> {x.k}
                    </div>
                    <div className="tabular mt-1 font-mono text-[13px]">{x.v}</div>
                    <div className="text-[10px] text-muted-foreground">{x.d}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
