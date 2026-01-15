"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { signIn } from "next-auth/react";

const ApiDemo = () => {
  const { data: session, status } = useSession();
  const [requestPayload, setRequestPayload] = useState(`{
  "apiKey": "your-api-key-here",
  "readmeContent": "# My Awesome Project\\n\\nThis is a sample README file for demonstration purposes.\\n\\n## Features\\n\\n- Feature 1: Fast and efficient\\n- Feature 2: Easy to use\\n- Feature 3: Well documented\\n\\n## Installation\\n\\n\\\`\\\`\\\`bash\\nnpm install\\n\\\`\\\`\\\`\\n\\n## Usage\\n\\nThis project demonstrates how to use our API. Simply send a POST request with your API key and README content.\\n\\n## Contributing\\n\\nContributions are welcome! Please feel free to submit a Pull Request."
}`);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showDocumentation, setShowDocumentation] = useState(false);

  const handleSendRequest = async () => {
    if (!session || status === "unauthenticated") {
      signIn("google", { callbackUrl: window.location.pathname });
      return;
    }

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      let parsedPayload;
      try {
        parsedPayload = JSON.parse(requestPayload);
      } catch (parseError) {
        setError("Invalid JSON format. Please check your request payload.");
        setLoading(false);
        return;
      }

      if (!parsedPayload.apiKey || !parsedPayload.readmeContent) {
        setError("Missing required fields: apiKey and readmeContent are required.");
        setLoading(false);
        return;
      }

      const res = await fetch("/api/github-summarizer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsedPayload),
      });

      const data = await res.json();
      setResponse(data);
      
      if (!data.success) {
        setError(data.error || "Request failed");
      }
    } catch (err) {
      setError(err.message || "Failed to send request. Please try again.");
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPayload = () => {
    setRequestPayload(`{
  "apiKey": "your-api-key-here",
  "readmeContent": "# My Awesome Project\\n\\nThis is a sample README file for demonstration purposes.\\n\\n## Features\\n\\n- Feature 1: Fast and efficient\\n- Feature 2: Easy to use\\n- Feature 3: Well documented\\n\\n## Installation\\n\\n\\\`\\\`\\\`bash\\nnpm install\\n\\\`\\\`\\\`\\n\\n## Usage\\n\\nThis project demonstrates how to use our API. Simply send a POST request with your API key and README content.\\n\\n## Contributing\\n\\nContributions are welcome! Please feel free to submit a Pull Request."
}`);
    setResponse(null);
    setError(null);
  };

  const handleDocumentationClick = () => {
    setShowDocumentation(!showDocumentation);
  };

  const handleDocumentationKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleDocumentationClick();
    }
  };

  const handleSendKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSendRequest();
    }
  };

  const handleResetKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleResetPayload();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">GitHub Summarizer API Demo</h3>
            <p className="text-sm text-blue-100">POST /api/github-summarizer</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDocumentationClick}
          onKeyDown={handleDocumentationKeyDown}
          className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          tabIndex={0}
          aria-label="Toggle documentation"
          aria-expanded={showDocumentation}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          Documentation
        </button>
      </div>

      {showDocumentation && (
        <div className="px-6 py-4 bg-blue-50 border-b border-blue-200">
          <div className="space-y-3 text-sm">
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Endpoint</h4>
              <code className="text-blue-600 bg-blue-100 px-2 py-1 rounded">POST /api/github-summarizer</code>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Request Body</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
                <li><code className="text-blue-600">apiKey</code> (string, required): Your API key for authentication</li>
                <li><code className="text-blue-600">readmeContent</code> (string, required): The README content to summarize</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Response</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
                <li><code className="text-blue-600">success</code> (boolean): Whether the request was successful</li>
                <li><code className="text-blue-600">data.summary</code> (string): Comprehensive summary of the repository</li>
                <li><code className="text-blue-600">data.cool_facts</code> (array): List of interesting facts about the repository</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Authentication</h4>
              <p className="text-gray-700">This endpoint requires Google SSO authentication. You must be signed in to use this API.</p>
            </div>
          </div>
        </div>
      )}

      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="request-payload" className="text-sm font-semibold text-gray-900">
              Request Payload
            </label>
            <button
              type="button"
              onClick={handleResetPayload}
              onKeyDown={handleResetKeyDown}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              tabIndex={0}
              aria-label="Reset to default payload"
            >
              Reset to Default
            </button>
          </div>
          <textarea
            id="request-payload"
            value={requestPayload}
            onChange={(e) => setRequestPayload(e.target.value)}
            className="w-full h-64 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
            spellCheck={false}
            aria-label="Request payload JSON"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleSendRequest}
            onKeyDown={handleSendKeyDown}
            disabled={loading || !session}
            className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-colors ${
              loading || !session
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
            tabIndex={0}
            aria-label="Send API request"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Sending...
              </span>
            ) : !session ? (
              "Sign In to Test"
            ) : (
              "Send Request"
            )}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start gap-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-red-600 flex-shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <div>
                <h4 className="font-semibold text-red-900 mb-1">Error</h4>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {response && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-900">
                Response
              </label>
              <span className={`text-xs px-2 py-1 rounded ${
                response.success
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}>
                {response.success ? "Success" : "Error"}
              </span>
            </div>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg overflow-x-auto">
              <pre className="text-sm font-mono text-gray-800 whitespace-pre-wrap">
                {JSON.stringify(response, null, 2)}
              </pre>
            </div>
            {response.success && response.data && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Summary</h4>
                <p className="text-sm text-green-800 mb-3">{response.data.summary}</p>
                {response.data.cool_facts && response.data.cool_facts.length > 0 && (
                  <>
                    <h4 className="font-semibold text-green-900 mb-2">Cool Facts</h4>
                    <ul className="list-disc list-inside text-sm text-green-800 space-y-1">
                      {response.data.cool_facts.map((fact, index) => (
                        <li key={index}>{fact}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApiDemo;
