
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Home from "./Pages/Home";
import Navbar from "./Pages/Navbar";
import ServicesPage from "./Pages/Service";
import Project from "./Pages/Project";
import Contact from "./Pages/Contact";
import FooterSection from "./Pages/FooterSection";

// Scroll to the top when navigating between pages.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function AppLayout() {
  return (
    <div className="min-h-screen min-w-[320px] overflow-x-hidden bg-[#F3F4F6]">
      <ScrollToTop />

      {/* Navbar is visible on every page */}
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/services" element={<ServicesPage />} />

          <Route path="/projects" element={<Project />} />

          <Route path="/contact" element={<Contact />} />

          {/* Redirect invalid URLs to Home */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>
      <FooterSection/>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
