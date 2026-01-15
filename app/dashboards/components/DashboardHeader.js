"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { signIn } from "next-auth/react";

const DashboardHeader = ({ onCreateClick }) => {
  const router = useRouter();
  const { data: session, status } = useSession();

  const handleBackClick = () => {
    router.push("/");
  };

  const handleBackKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleBackClick();
    }
  };

  const handleCreateClick = () => {
    if (!session || status === "unauthenticated") {
      signIn("google", { callbackUrl: "/dashboards" });
      return;
    }
    onCreateClick();
  };

  const handleCreateKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCreateClick();
    }
  };

  return (
    <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
      <div className="flex-1 min-w-0">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
          API Keys Dashboard
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-gray-600">
          Manage your API keys with full CRUD operations
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto">
        <button
          type="button"
          className="w-full sm:w-auto px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors text-sm sm:text-base"
          tabIndex={0}
          aria-label="Go back to home"
          onClick={handleBackClick}
          onKeyDown={handleBackKeyDown}
        >
          ← Back
        </button>
        <button
          type="button"
          className="w-full sm:w-auto px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium text-sm sm:text-base"
          tabIndex={0}
          aria-label="Create new API key"
          onClick={handleCreateClick}
          onKeyDown={handleCreateKeyDown}
        >
          + Create API Key
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
