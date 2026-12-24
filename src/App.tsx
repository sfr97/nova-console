import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { ConsoleLayout } from "@/components/console/layout";
import OverviewPage from "@/pages/overview";
import UsagePage from "@/pages/usage";
import TokensPage from "@/pages/tokens";
import GroupsPage from "@/pages/groups";
import BillingPage from "@/pages/billing";
import TeamPage from "@/pages/team";
import PlaygroundPage from "@/pages/playground";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/console/overview" replace />} />
        <Route path="/console" element={<ConsoleLayout />}>
          <Route index element={<Navigate to="/console/overview" replace />} />
          <Route path="overview" element={<OverviewPage />} />
          <Route path="usage" element={<UsagePage />} />
          <Route path="tokens" element={<TokensPage />} />
          <Route path="groups" element={<GroupsPage />} />
          <Route path="billing" element={<BillingPage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="playground" element={<PlaygroundPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/console/overview" replace />} />
      </Routes>
    </HashRouter>
  );
}
