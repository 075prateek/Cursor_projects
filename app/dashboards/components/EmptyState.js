"use client";

import { useSession, signIn } from "next-auth/react";

const EmptyState = ({ type, onCreateClick, onClearSearch }) => {
  const { data: session, status } = useSession();

  const handleCreateClick = () => {
    if (!session || status === "unauthenticated") {
      signIn("google", { callbackUrl: "/dashboards" });
      return;
    }
    onCreateClick();
  };
  if (type === "no-results") {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-12 text-center">
        <div className="text-4xl sm:text-5xl md:text-6xl mb-4">🔍</div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          No Results Found
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-gray-500 mb-4">
          No API keys match your search query.
        </p>
        <button
          type="button"
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors text-sm sm:text-base"
          tabIndex={0}
          aria-label="Clear search"
          onClick={onClearSearch}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onClearSearch();
            }
          }}
        >
          Clear Search
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-12 text-center">
      <div className="text-4xl sm:text-5xl md:text-6xl mb-4">🔑</div>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
        No API Keys Yet
      </h2>
      <p className="text-sm sm:text-base md:text-lg text-gray-500 mb-6">
        Create your first API key to get started with managing your keys.
      </p>
      <button
        type="button"
        className="px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium text-sm sm:text-base"
        tabIndex={0}
        aria-label="Create your first API key"
        onClick={handleCreateClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleCreateClick();
          }
        }}
      >
        Create Your First API Key
      </button>
    </div>
  );
};

export default EmptyState;
