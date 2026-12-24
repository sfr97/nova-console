import { useState } from "react";
import { Download, Receipt, Ticket } from "lucide-react";
import { Topbar } from "@/components/console/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn, cny } from "@/lib/utils";
import { bills, summary } from "@/data/demo";

const plans = [
  { amount: 50, gift: 0 },
  { amount: 100, gift: 10 },
  { amount: 200, gift: 20 },
  { amount: 500, gift: 80 },
];

export default function BillingPage() {
  const [picked, setPicked] = useState(100);

  return (
    <>
      <Topbar
        title="钱包与账单"
        actions={
          <>
            <Button variant="outline" size="sm" className="h-7">
              <Receipt className="size-3.5" /> 开具发票
            </Button>
            <Button variant="outline" size="sm" className="h-7">
              订阅套餐
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-3 px-5 py-4">
        <div className="grid grid-cols-2 divide-x overflow-hidden rounded-xl border bg-card lg:grid-cols-4">
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">可用余额</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">{cny(summary.balance)}</div>
            <div className="text-[10.5px] text-muted-foreground">可用于所有分组</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">在途预留</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">{cny(summary.reserved)}</div>
            <div className="text-[10.5px] text-muted-foreground">请求结束后结算释放</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">本月消费</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">{cny(summary.weekCost)}</div>
            <div className="text-[10.5px] text-muted-foreground">计费 {summary.weekCalls} 次</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">累计充值</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">{cny(210)}</div>
            <div className="text-[10.5px] text-muted-foreground">含赠送 ¥30</div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.6fr_1fr]">
          <Card>
            <CardHeader className="border-b py-2.5">
              <CardTitle>充值</CardTitle>
              <span className="ml-auto text-[11.5px] text-muted-foreground">
                支付宝 / 微信 / 对公转账
              </span>
            </CardHeader>
            <CardContent className="pt-3">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {plans.map((p) => (
                  <button
                    key={p.amount}
                    onClick={() => setPicked(p.amount)}
                    className={cn(
                      "rounded-lg border px-3 py-3 text-left transition-colors hover:border-foreground/20",
                      picked === p.amount && "border-foreground shadow-[0_0_0_1px_hsl(var(--foreground))_inset]",
                    )}
                  >
                    <div className="tabular flex items-center gap-1 font-mono text-[16px] font-medium">
                      ¥{p.amount}
                      {p.gift > 0 && <Badge variant="warning">送 {p.gift}</Badge>}
                    </div>
                    <div className="mt-1 text-[10.5px] text-muted-foreground">
                      到账 {cny(p.amount + p.gift)}
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button size="sm">立即充值 {cny(picked)}</Button>
                <Button variant="outline" size="sm">
                  <Ticket className="size-3.5" /> 兑换码
                </Button>
                <span className="text-[10.5px] text-muted-foreground">最低 ¥10 起，余额不过期</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b py-2.5">
              <CardTitle>额度与告警</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 pt-3 text-[11.5px]">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">余额告警阈值</span>
                <span className="tabular font-mono">¥20.00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">自动充值</span>
                <Badge variant="muted">未开启</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">发票抬头</span>
                <span>个人</span>
              </div>
              <div className="rounded-md bg-muted/50 px-2 py-1.5 text-[11px] text-muted-foreground">
                余额跌破阈值会通过邮件与站内信提醒，避免请求中断。
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="border-b py-2">
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">全部</TabsTrigger>
                <TabsTrigger value="cost">消费</TabsTrigger>
                <TabsTrigger value="topup">充值</TabsTrigger>
                <TabsTrigger value="refund">退款</TabsTrigger>
              </TabsList>
            </Tabs>
            <Button variant="outline" size="xs" className="ml-auto">
              <Download className="size-3" /> 导出
            </Button>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>时间</TableHead>
                <TableHead>类型</TableHead>
                <TableHead className="text-right">金额</TableHead>
                <TableHead className="text-right">余额</TableHead>
                <TableHead>说明</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((b) => (
                <TableRow key={b.time}>
                  <TableCell className="tabular font-mono text-[11.5px] text-muted-foreground">{b.time}</TableCell>
                  <TableCell>
                    <Badge
                      variant={b.type === "消费" ? "muted" : b.type === "充值" ? "success" : "warning"}
                    >
                      {b.type}
                    </Badge>
                  </TableCell>
                  <TableCell
                    className={cn(
                      "tabular text-right font-mono text-[11.5px]",
                      b.amount > 0 ? "text-emerald-600" : "text-foreground",
                    )}
                  >
                    {b.amount > 0 ? "+" : ""}
                    {b.amount.toFixed(2)}
                  </TableCell>
                  <TableCell className="tabular text-right font-mono text-[11.5px] text-muted-foreground">
                    {cny(b.balance)}
                  </TableCell>
                  <TableCell className="text-[11.5px] text-muted-foreground">{b.note}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </>
  );
}
