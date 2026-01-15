"use client";

import { useState } from "react";
import Sidebar from "../dashboards/components/Sidebar";

const AppLayout = ({ children, showMobileMenu = true }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleToggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const handleToggleSidebarKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleToggleSidebar();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />
      <main className="flex-1 overflow-x-hidden relative pt-12 md:pt-0">
        {showMobileMenu && (
          <button
            type="button"
            className="md:hidden fixed top-3 left-3 sm:top-4 sm:left-4 z-30 px-2.5 py-2 sm:px-3 sm:py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors shadow-md"
            tabIndex={0}
            aria-label="Toggle sidebar"
            aria-expanded={sidebarOpen}
            onClick={handleToggleSidebar}
            onKeyDown={handleToggleSidebarKeyDown}
          >
            <svg
              width="20"
              height="20"
              className="sm:w-6 sm:h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        )}
        {children}
      </main>
    </div>
  );
};

export default AppLayout;
