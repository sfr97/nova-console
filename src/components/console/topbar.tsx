import type { ReactNode } from "react";
import { Bell, PanelLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Topbar({ title, actions }: { title: string; actions?: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 flex h-[52px] items-center gap-2.5 border-b bg-card px-5">
      <button className="grid h-6 w-6 place-items-center rounded-md border text-muted-foreground">
        <PanelLeft className="size-3.5" strokeWidth={1.7} />
      </button>
      <h1 className="text-[13.5px] font-medium">{title}</h1>

      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
          <Search className="size-4" strokeWidth={1.7} />
        </Button>
        {actions}
        <Button variant="ghost" size="icon" className="relative h-7 w-7 text-muted-foreground">
          <Bell className="size-4" strokeWidth={1.7} />
          <span className="absolute right-1 top-1 size-1.5 rounded-full bg-destructive" />
        </Button>
      </div>
    </header>
  );
}
