import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import ScrollToTop from "../components/ScrollToTop";
import HomePage from "../pages/HomePage";
import ContentPage from "../pages/ContentPage";
import NotFound from "../pages/NotFound";
import navigation from "../data/navigation";

const getNavigationRoutes = () => navigation.flatMap((item) => {
  if (item.title === "Home" || item.title === "More") return [];
  const routes = item.path && item.path !== "/" ? [item.path] : [];
  if (item.children) item.children.forEach((child) => routes.push(child.path));
  return routes;
});

const AppRoutes = () => {
  const pageRoutes = [...new Set([...getNavigationRoutes(), "/admissions", "/students-life", "/academics", "/gallery", "/events", "/contact", "/careers", "/privacy-policy", "/affiliation", "/kulgeet"])];
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          {pageRoutes.map((path) => <Route key={path} path={path.replace(/^\//, "")} element={<ContentPage />} />)}
          <Route path="events/:slug" element={<ContentPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
