import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import HomePage from "./pages/HomePage";
import "./styles.css";
import "./responsive.css";

const AdminPanelPage = lazy(() => import("./pages/AdminPanelPage"));

function AdminRoute() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.append(meta);
    return () => meta.remove();
  }, []);
  return (
    <Suspense fallback={<p className="simple-page" role="status">Abrindo painel…</p>}>
      <AdminPanelPage />
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/painel" element={<AdminRoute />} />
        <Route path="*" element={<main className="simple-page"><h1>Página não encontrada</h1><Link to="/">Voltar ao portfólio</Link></main>} />
      </Routes>
    </BrowserRouter>
  );
}
