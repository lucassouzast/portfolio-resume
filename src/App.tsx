import { CssBaseline } from "@mui/material";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import HomePage from "./pages/HomePage"; 
import Loading from "./components/Loading";

const AdminPanelPage = lazy(() => import("./pages/AdminPanelPage"));

function App() {
  return (
    <>
      <CssBaseline />
      <Router>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/painel" element={<AdminPanelPage />} />
          </Routes>
        </Suspense>
      </Router>
    </>
  );
}

export default App;
