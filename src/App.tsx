import { lazy, Suspense } from "react";
import "./App.css";

const MainContainer = lazy(() => import("./components/MainContainer"));
const District = lazy(() => import("./components/District"));
import { LoadingProvider } from "./context/LoadingProvider";

const App = () => {
  if (window.location.pathname.replace(/\/$/, "") === "/district") {
    return <Suspense fallback={<p>Opening District × Cafés…</p>}><District /></Suspense>;
  }
  return (
    <LoadingProvider>
      <Suspense>
        <MainContainer />
      </Suspense>
    </LoadingProvider>
  );
};

export default App;
