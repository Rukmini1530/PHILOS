import React from "react";
import { Outlet } from "react-router-dom";
import { cn } from "../../utils/helpers";
import AppHeader from "../layout/AppHeader";
import AppSidebar from "../layout/AppSidebar";
import AppFooter from "../layout/AppFooter";
import { SpaceBackground } from "../../components/space";

// Protected routes - simplified structure
function ProtectedRoutes() {
  return /*#__PURE__*/ (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col h-screen">
      {/* Space Background for authenticated routes */}
      <SpaceBackground
        intensity="subtle"
        showStars={true}
        showGradients={true}
        backgroundImage="/space-bg.jpg"
      />
      <AppHeader />
      <main className="flex-1 flex min-h-0 bg-gray-900 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}

const Layout = () => {
  return <ProtectedRoutes />;
};

export default Layout;