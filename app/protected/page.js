"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { signIn } from "next-auth/react";
import AppLayout from "../components/AppLayout";
import Toast from "../dashboards/components/Toast";
import { useToast } from "../dashboards/hooks/useToast";

const ProtectedPageContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { data: session, status } = useSession();
  const { toast, showToast, hideToast } = useToast();
  const [validating, setValidating] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [needsAuth, setNeedsAuth] = useState(false);
  const apiKey = searchParams.get("key");

  useEffect(() => {
    if (status === "unauthenticated") {
      setNeedsAuth(true);
      setValidating(false);
      showToast("Please sign in to validate API keys", "error");
      return;
    }

    if (status === "loading") {
      return;
    }

    const validateApiKey = async () => {
      if (!apiKey) {
        showToast("No API key provided", "error");
        setValidating(false);
        return;
      }

      try {
        const response = await fetch("/api/validate-api-key", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ apiKey }),
        });

        const result = await response.json();

        if (response.status === 401) {
          setNeedsAuth(true);
          showToast("Please sign in to validate API keys", "error");
        } else if (result.success && result.valid) {
          setIsValid(true);
          showToast("Valid API key, /protected can be accessed", "success");
        } else {
          setIsValid(false);
          showToast(result.error || "Invalid API key", "error");
        }
      } catch (error) {
        console.error("Error validating API key:", error);
        setIsValid(false);
        showToast("Failed to validate API key", "error");
      } finally {
        setValidating(false);
      }
    };

    if (session) {
      validateApiKey();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiKey, session, status]);

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Protected Page
        </h1>

        {needsAuth ? (
          <div className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-yellow-600"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <p className="text-yellow-800 font-medium">
                  Authentication Required
                </p>
              </div>
              <p className="text-sm text-yellow-700 mb-4">
                You must be signed in to validate API keys. Please sign in with your Google account to continue.
              </p>
              <button
                onClick={() => signIn("google", { callbackUrl: `/protected?key=${encodeURIComponent(apiKey || "")}` })}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium flex items-center justify-center gap-2"
                tabIndex={0}
                aria-label="Sign in with Google"
              >
                <svg
                  className="w-5 h-5"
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
          </div>
        ) : validating ? (
          <div className="text-center py-6 sm:py-8">
            <div className="text-3xl sm:text-4xl mb-4">⏳</div>
            <p className="text-gray-600 text-base sm:text-lg">Validating API key...</p>
          </div>
        ) : isValid ? (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-green-600"
                  aria-hidden="true"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <p className="text-green-800 font-medium">
                  Access Granted! This is a protected page.
                </p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                Welcome to the Protected Area
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                Your API key has been validated successfully. You now have
                access to this protected content.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-red-600"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <p className="text-red-800 font-medium">
                Access Denied. Invalid API key.
              </p>
            </div>
          </div>
        )}

        <div className="mt-6">
          <a
            href="/playground"
            className="text-blue-600 hover:text-blue-800 underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            tabIndex={0}
            aria-label="Go back to API Playground"
          >
            ← Back to API Playground
          </a>
        </div>
        </div>
      </div>
      <Toast toast={toast} onClose={hideToast} />
    </AppLayout>
  );
};

const ProtectedPage = () => {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
            <div className="text-center py-8">
              <div className="text-4xl mb-4">⏳</div>
              <p className="text-gray-600 text-lg">Loading...</p>
            </div>
          </div>
        </main>
      }
    >
      <ProtectedPageContent />
    </Suspense>
  );
};

export default ProtectedPage;
