import { Route, Routes } from "react-router";
import { Layout } from "./components/layout/Layout";
import { RequireAuth } from "./components/layout/RequireAuth";
import { HomePage } from "./pages/HomePage";
import { LogDetailPage } from "./pages/LogDetailPage";
import { LogEditPage } from "./pages/LogEditPage";
import { LoginPage } from "./pages/LoginPage";
import { LogListPage } from "./pages/LogListPage";
import { LogNewPage } from "./pages/LogNewPage";
import { MyPage } from "./pages/MyPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/logs" element={<LogListPage />} />
        <Route path="/logs/:id" element={<LogDetailPage />} />
        {/* 로그인해야 열리는 화면 */}
        <Route element={<RequireAuth />}>
          <Route path="/logs/new" element={<LogNewPage />} />
          <Route path="/logs/:id/edit" element={<LogEditPage />} />
          <Route path="/me" element={<MyPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
