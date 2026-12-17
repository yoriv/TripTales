import { Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { EmptyState } from "./components/ui/EmptyState";
import { copy } from "./data/copy";
import { DestinationPage } from "./pages/DestinationPage";
import { ExplorePage } from "./pages/ExplorePage";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";
import { SharePage } from "./pages/SharePage";

function NotFoundPage() {
  return (
    <div className="page page-enter">
      <EmptyState
        emoji={copy.notFound.emoji}
        title={copy.notFound.title}
        body={copy.notFound.body}
        cta={{ label: copy.notFound.cta, to: "/" }}
      />
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="share" element={<SharePage />} />
        <Route path="d/:slug" element={<DestinationPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
