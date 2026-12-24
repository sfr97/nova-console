import { Plus, Server, Users, Wallet } from "lucide-react";
import { Topbar } from "@/components/console/topbar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

const feats = [
  { icon: Wallet, title: "统一额度分配", desc: "按月或总额为成员设置独立预算上限，超限自动停用密钥" },
  { icon: Server, title: "共享上游通道", desc: "支持向成员开放自有账号与专属线路，不影响主账号余额" },
  { icon: Users, title: "独立用量账单", desc: "实时追踪每位成员的请求消耗、成功率与席位状态" },
];

export default function TeamPage() {
  return (
    <>
      <Topbar
        title="团队"
        actions={
          <Button size="sm" className="h-7">
            <Plus className="size-3.5" /> 新建团队
          </Button>
        }
      />

      <div className="px-5 py-4">
        <Card>
          <CardHeader className="border-b py-2.5">
            <CardTitle>团队</CardTitle>
            <span className="ml-auto text-[11.5px] text-muted-foreground">暂未加入任何团队</span>
          </CardHeader>
          <div className="flex flex-col items-center px-5 py-10 text-center">
            <div className="grid size-11 place-items-center rounded-xl border bg-muted/40 text-muted-foreground">
              <Users className="size-5" strokeWidth={1.5} />
            </div>
            <h3 className="mt-3 text-[13px] font-medium">暂无团队</h3>
            <p className="mt-1 text-[11.5px] text-muted-foreground">
              创建团队后可向成员分配消费额度或共享自有上游账号。
            </p>
            <div className="mt-4 flex gap-2">
              <Button size="sm">
                <Plus className="size-3.5" /> 创建团队
              </Button>
              <Button variant="outline" size="sm">
                接受邀请
              </Button>
            </div>

            <div className="mt-8 grid w-full grid-cols-1 gap-2 sm:grid-cols-3">
              {feats.map((f) => (
                <div key={f.title} className="rounded-lg border p-3 text-left">
                  <f.icon className="size-3.5 text-muted-foreground" strokeWidth={1.6} />
                  <div className="mt-2 text-[11.5px] font-medium">{f.title}</div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
