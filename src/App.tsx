import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "@/components/error-boundary";
import { Layout } from "@/components/layout";
import { DiscoveryPage } from "@/pages/discovery-page";
import { DetailPage } from "@/pages/detail-page";
import { TeamPage } from "@/pages/team-page";
import { NotFoundPage } from "@/pages/not-found-page";

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<DiscoveryPage />} />
            <Route path="pokemon/:id" element={<DetailPage />} />
            <Route path="team" element={<TeamPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
