import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./layouts";
import { lazy, Suspense } from "react";

const FavoritesPage = lazy(() => import("./pages/Favorites.page"));
const IndexPage = lazy(() => import("./pages/Index.page"));

const AppRouter = () => {
  return (
    <BrowserRouter
      future={{
        v7_relativeSplatPath: true,
        v7_startTransition: true,
      }}
    >
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <Suspense fallback="Loading...">
                <IndexPage />
              </Suspense>
            }
            index
          />
          <Route
            path="/favorites"
            element={
              <Suspense fallback="Loading...">
                <FavoritesPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
