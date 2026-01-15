"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import AppLayout from "../components/AppLayout";

const PlaygroundPage = () => {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      // Optionally redirect or show message
    }
  }, [status]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!apiKey.trim()) {
      return;
    }

    if (!session || status === "unauthenticated") {
      signIn("google", { callbackUrl: `/protected?key=${encodeURIComponent(apiKey)}` });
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
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          API Playground
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mb-6">
          {session ? "Enter your API key to test and validate it" : "Please sign in to validate API keys"}
        </p>
        {!session && status === "unauthenticated" && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800 mb-3">
              You need to be signed in to validate API keys.
            </p>
            <button
              onClick={() => signIn("google", { callbackUrl: "/playground" })}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors flex items-center justify-center gap-2"
              tabIndex={0}
              aria-label="Sign in with Google"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Sign in with Google
            </button>
          </div>
        )}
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
              disabled={!session || status === "unauthenticated"}
              placeholder={session ? "Enter your API key" : "Sign in to validate API keys"}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-400 font-mono text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
              tabIndex={0}
              aria-label="API key input"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !session || status === "unauthenticated"}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            tabIndex={0}
            aria-label="Submit API key for validation"
          >
            {loading ? "Validating..." : !session ? "Sign in to Validate" : "Validate API Key"}
          </button>
        </form>
      </div>
      </div>
    </AppLayout>
  );
};

export default PlaygroundPage;
