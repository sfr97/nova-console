import { ArrowRight, Columns3, Info } from "lucide-react";
import { Topbar } from "@/components/console/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { groups } from "@/data/demo";

const rules = [
  "首选机房优先命中，账号冷却或被上游限流时自动跳过",
  "首选机房全部不可用时，按派单顺序降到备选机房",
  "仍未成功则走官方资源，按该分组倍率结算",
];

export default function GroupsPage() {
  return (
    <>
      <Topbar
        title="按量付费"
        actions={
          <Button variant="outline" size="sm" className="h-7">
            查看价格
          </Button>
        }
      />

      <div className="flex flex-col gap-3 px-5 py-4">
        <div className="grid grid-cols-2 divide-x overflow-hidden rounded-xl border bg-card lg:grid-cols-4">
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">平台分组</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">4</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">自供分组</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">0</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">可用模型</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">6</div>
          </div>
          <div className="px-4 py-3">
            <div className="text-[11px] text-muted-foreground">已绑定密钥</div>
            <div className="tabular mt-1 font-mono text-[17px] font-medium">3</div>
          </div>
        </div>

        <Card>
          <CardHeader className="border-b py-2.5">
            <CardTitle>按量付费分组</CardTitle>
            <span className="text-[11.5px] text-muted-foreground">
              共 {groups.length} 个分组 · 第 1 / 1 页
            </span>
            <Button variant="outline" size="xs" className="ml-auto">
              <Columns3 className="size-3" /> 列
            </Button>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>分组</TableHead>
                <TableHead>派单顺序</TableHead>
                <TableHead className="text-right">倍率</TableHead>
                <TableHead className="text-right">可用模型</TableHead>
                <TableHead className="text-right">已绑定密钥</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {groups.map((g) => (
                <TableRow key={g.name}>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12.5px] font-medium">{g.name}</span>
                      {g.disabled && <Badge variant="muted">已停用</Badge>}
                    </div>
                    <div className="mt-0.5 text-[10.5px] text-muted-foreground">
                      平台线路 · 计费 {g.rate}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
                      <span className="grid size-4 place-items-center rounded bg-muted font-mono text-[10px] text-foreground">
                        {g.order}
                      </span>
                      平台
                    </div>
                  </TableCell>
                  <TableCell className="tabular text-right font-mono text-[11.5px]">{g.rate}</TableCell>
                  <TableCell className="tabular text-right font-mono text-[11.5px]">{g.models}</TableCell>
                  <TableCell className="tabular text-right font-mono text-[11.5px]">{g.boundKeys}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button variant="outline" size="xs">
                        新建密钥
                      </Button>
                      <Button variant="ghost" size="xs" className="text-muted-foreground">
                        价格
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card>
          <CardHeader className="border-b py-2.5">
            <CardTitle>派单规则</CardTitle>
            <span className="ml-auto flex items-center gap-1 text-[11.5px] text-muted-foreground">
              按分组顺序执行 <ArrowRight className="size-3" />
            </span>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 pt-3 text-[11.5px] text-muted-foreground">
            {rules.map((r, i) => (
              <div key={r} className="flex items-start gap-2">
                <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded bg-muted font-mono text-[10px] text-foreground">
                  {i + 1}
                </span>
                {r}
              </div>
            ))}
            <div className="mt-1 flex items-start gap-2 rounded-md bg-muted/50 px-2 py-1.5 text-[11px]">
              <Info className="mt-0.5 size-3 shrink-0" />
              结算按实际用量，预留余额多退少补；已经开始输出的请求不会重发。
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
