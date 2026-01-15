"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "../components/AppLayout";

const PlaygroundPage = () => {
  const router = useRouter();
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!apiKey.trim()) {
      return;
    }

    setLoading(true);
    router.push(`/protected?key=${encodeURIComponent(apiKey)}`);
  };

  const handleInputChange = (event) => {
    setApiKey(event.target.value);
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          API Playground
        </h1>
        <p className="text-gray-600 mb-6">
          Enter your API key to test and validate it
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label
              htmlFor="apiKey"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              API Key <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="apiKey"
              name="apiKey"
              value={apiKey}
              onChange={handleInputChange}
              required
              placeholder="Enter your API key"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-400 font-mono text-sm"
              tabIndex={0}
              aria-label="API key input"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            tabIndex={0}
            aria-label="Submit API key for validation"
          >
            {loading ? "Validating..." : "Validate API Key"}
          </button>
        </form>
      </div>
      </div>
    </AppLayout>
  );
};

export default PlaygroundPage;
