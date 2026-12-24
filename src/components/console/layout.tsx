import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/console/sidebar";

export function ConsoleLayout() {
  return (
    <div className="flex min-h-screen bg-muted/30">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  );
}
