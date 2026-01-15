"use client";

import { useRouter } from "next/navigation";

const DashboardHeader = ({ onCreateClick }) => {
  const router = useRouter();

  const handleBackClick = () => {
    router.push("/");
  };

  const handleBackKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleBackClick();
    }
  };

  const handleCreateKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onCreateClick();
    }
  };

  return (
    <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          API Keys Dashboard
        </h1>
        <p className="text-lg text-gray-600">
          Manage your API keys with full CRUD operations
        </p>
      </div>
      <div className="flex gap-4 flex-wrap">
        <button
          type="button"
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
          tabIndex={0}
          aria-label="Go back to home"
          onClick={handleBackClick}
          onKeyDown={handleBackKeyDown}
        >
          ← Back
        </button>
        <button
          type="button"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
          tabIndex={0}
          aria-label="Create new API key"
          onClick={onCreateClick}
          onKeyDown={handleCreateKeyDown}
        >
          + Create API Key
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
