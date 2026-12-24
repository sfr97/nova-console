import { NavLink, useLocation } from "react-router-dom";
import {
  BarChart3,
  FlaskConical,
  Gift,
  KeyRound,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Server,
  Users,
  Wallet,
} from "lucide-react";
import { cn, cny } from "@/lib/utils";
import { summary } from "@/data/demo";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const nav = [
  { to: "/console/overview", label: "概览", icon: LayoutDashboard },
  { to: "/console/usage", label: "用量", icon: BarChart3 },
  { to: "/console/playground", label: "训练场", icon: FlaskConical },
  { to: "/console/tokens", label: "API 密钥", icon: KeyRound, badge: "4" },
  { to: "/console/groups", label: "按量付费", icon: Layers },
  { to: "/console/billing", label: "钱包与账单", icon: Wallet },
  { to: "/console/team", label: "团队", icon: Users },
];

const secondary = [
  { label: "渠道与收益", icon: Server },
  { label: "福利", icon: Gift },
  { label: "消息与支持", icon: LifeBuoy, count: "1" },
];

export function Sidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="sticky top-0 flex h-screen w-[236px] shrink-0 flex-col border-r bg-card">
      <div className="flex h-[52px] items-center gap-2 px-3.5">
        <div className="grid h-6 w-6 place-items-center rounded-md bg-primary text-[11px] font-bold text-primary-foreground">
          N
        </div>
        <span className="truncate text-[13px] font-medium">Nova API</span>
        <kbd className="ml-auto rounded border px-1 text-[10px] text-muted-foreground">⌘K</kbd>
      </div>

      <nav className="flex flex-col gap-0.5 px-2">
        {nav.map((item) => {
          const active = pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                "flex h-[32px] items-center gap-2 rounded-md px-2 text-[12.5px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                active && "bg-accent font-medium text-foreground",
              )}
            >
              <item.icon className="size-[15px] opacity-80" strokeWidth={1.7} />
              {item.label}
              {item.badge && (
                <span className="ml-auto font-mono text-[10.5px] text-muted-foreground">{item.badge}</span>
              )}
            </NavLink>
          );
        })}

        <Separator className="my-2" />

        {secondary.map((item) => (
          <button
            key={item.label}
            className="flex h-[30px] items-center gap-2 rounded-md px-2 text-[12px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <item.icon className="size-[14px] opacity-70" strokeWidth={1.7} />
            {item.label}
            <span className="ml-auto text-[10px] opacity-70">{item.count ?? "›"}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-2 px-2 pb-2">
        <div className="rounded-lg border px-3 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Wallet className="size-3" strokeWidth={1.6} /> 可用余额
          </div>
          <div className="tabular mt-1 font-mono text-[15px] font-medium">{cny(summary.balance)}</div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10.5px] text-muted-foreground">
              今日消耗 {cny(weekCostPerDay(summary.weekCost))}
            </span>
            <Button size="xs" variant="outline" className="h-6 px-2 text-[10.5px]">
              充值
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg px-1 py-1.5">
          <Avatar className="h-6 w-6">
            <AvatarFallback className="text-[10px]">宋</AvatarFallback>
          </Avatar>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-[11.5px] font-medium">小宋</div>
            <div className="truncate text-[10px] text-muted-foreground">@admin</div>
          </div>
          <button className="ml-auto text-[10px] text-muted-foreground">⇅</button>
        </div>
      </div>
    </aside>
  );
}

function weekCostPerDay(week: number) {
  return Math.round((week / 7) * 100) / 100;
}
