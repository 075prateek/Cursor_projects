"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import AppLayout from "../components/AppLayout";
import Toast from "../dashboards/components/Toast";
import { useToast } from "../dashboards/hooks/useToast";

const ProtectedPageContent = () => {
  const searchParams = useSearchParams();
  const { toast, showToast, hideToast } = useToast();
  const [validating, setValidating] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const apiKey = searchParams.get("key");

  useEffect(() => {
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

        if (result.success && result.valid) {
          setIsValid(true);
          showToast("Valid API key, /protected can be accessed", "success");
        } else {
          setIsValid(false);
          showToast("Invalid API key", "error");
        }
      } catch (error) {
        console.error("Error validating API key:", error);
        setIsValid(false);
        showToast("Failed to validate API key", "error");
      } finally {
        setValidating(false);
      }
    };

    validateApiKey();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiKey]);

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Protected Page
        </h1>

        {validating ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">⏳</div>
            <p className="text-gray-600 text-lg">Validating API key...</p>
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
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Welcome to the Protected Area
              </h2>
              <p className="text-gray-600">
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
