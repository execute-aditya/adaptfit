import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import AppShell from "./components/AppShell";

function App() {
  return (
    <AppProvider>
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#F5F0E8" }}>
          <div className="text-center">
            <div className="text-5xl mb-4">♿</div>
            <p className="font-display text-lg" style={{ color: "#1A6B5A" }}>Loading AdaptFit…</p>
          </div>
        </div>
      }>
        <Routes>
          <Route path="/*" element={<AppShell />} />
        </Routes>
      </Suspense>
    </AppProvider>
  );
}

export default App;
