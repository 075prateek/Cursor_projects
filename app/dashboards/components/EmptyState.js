"use client";

const EmptyState = ({ type, onCreateClick, onClearSearch }) => {
  if (type === "no-results") {
    return (
      <div className="bg-white rounded-lg shadow-lg p-12 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          No Results Found
        </h2>
        <p className="text-gray-500 text-lg mb-4">
          No API keys match your search query.
        </p>
        <button
          type="button"
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors"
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
    <div className="bg-white rounded-lg shadow-lg p-12 text-center">
      <div className="text-6xl mb-4">🔑</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        No API Keys Yet
      </h2>
      <p className="text-gray-500 text-lg mb-6">
        Create your first API key to get started with managing your keys.
      </p>
      <button
        type="button"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
        tabIndex={0}
        aria-label="Create your first API key"
        onClick={onCreateClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onCreateClick();
          }
        }}
      >
        Create Your First API Key
      </button>
    </div>
  );
};

export default EmptyState;
