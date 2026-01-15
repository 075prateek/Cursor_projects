"use client";

import { useRouter, usePathname } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import { useState } from "react";

const Sidebar = ({ isOpen, onClose, isCollapsed, onToggleCollapse }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const handleNavigation = (path) => {
    router.push(path);
    if (onClose) {
      onClose();
    }
  };

  const handleNavigationKeyDown = (event, path) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleNavigation(path);
    }
  };

  const handleToggleCollapse = () => {
    if (onToggleCollapse) {
      onToggleCollapse();
    }
  };

  const handleToggleCollapseKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleToggleCollapse();
    }
  };

  const menuItems = [
    {
      id: "api-keys",
      label: "API Keys",
      path: "/dashboards",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
        </svg>
      ),
    },
    {
      id: "api-playground",
      label: "API Playground",
      path: "/playground",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
    },
    {
      id: "home",
      label: "Home",
      path: "/",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      ),
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar overlay"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onClose();
            }
          }}
        />
      )}
      <aside
        className={`fixed top-0 left-0 h-full bg-white shadow-lg z-50 transform transition-all duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static md:z-auto ${
          isCollapsed ? "md:w-16" : "md:w-64"
        } w-64`}
        role="complementary"
        aria-label="Navigation sidebar"
      >
        <div className="flex flex-col h-full">
          <div className={`border-b border-gray-200 ${isCollapsed ? "p-4" : "p-6"} flex items-center ${isCollapsed ? "justify-center" : "justify-between"}`}>
            {!isCollapsed ? (
              <>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900">Dashboard</h2>
                  <p className="text-sm text-gray-500 mt-1">API Management</p>
                </div>
                <button
                  type="button"
                  className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-gray-600 hover:text-gray-900 ml-2"
                  tabIndex={0}
                  aria-label="Collapse sidebar"
                  onClick={handleToggleCollapse}
                  onKeyDown={handleToggleCollapseKeyDown}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-gray-600 hover:text-gray-900"
                tabIndex={0}
                aria-label="Expand sidebar"
                onClick={handleToggleCollapse}
                onKeyDown={handleToggleCollapseKeyDown}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            )}
          </div>

          <nav className="flex-1 p-4" aria-label="Main navigation">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`w-full flex items-center ${
                        isCollapsed ? "justify-center" : "gap-3"
                      } px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? "bg-blue-50 text-blue-700 font-medium"
                          : "text-gray-700 hover:bg-gray-50"
                      } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                      tabIndex={0}
                      aria-label={`Navigate to ${item.label}`}
                      aria-current={isActive ? "page" : undefined}
                      title={isCollapsed ? item.label : undefined}
                      onClick={() => handleNavigation(item.path)}
                      onKeyDown={(e) => handleNavigationKeyDown(e, item.path)}
                    >
                      <span className="flex-shrink-0" aria-hidden="true">
                        {item.icon}
                      </span>
                      {!isCollapsed && <span>{item.label}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {!isCollapsed && (
            <div className="p-4 border-t border-gray-200">
              <div className="text-xs text-gray-500">
                <p>API Keys Manager</p>
                <p className="mt-1">Version 1.0.0</p>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
