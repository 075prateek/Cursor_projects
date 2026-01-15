"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { copyToClipboard } from "../utils/helpers";

const ApiKeysTable = ({ apiKeys, showKey, onToggleShowKey, onEdit, onDelete, onCopy }) => {
  const { data: session, status } = useSession();

  const handleEdit = (key) => {
    if (!session || status === "unauthenticated") {
      onCopy("Please sign in to edit API keys", "error");
      return;
    }
    onEdit(key);
  };

  const handleDelete = (id) => {
    if (!session || status === "unauthenticated") {
      onCopy("Please sign in to delete API keys", "error");
      return;
    }
    onDelete(id);
  };
  const handleCopyKey = async (key) => {
    const success = await copyToClipboard(key);
    if (success) {
      onCopy("API key copied to clipboard!", "success");
    } else {
      onCopy("Failed to copy API key", "error");
    }
  };

  const handleCopyKeyKeyDown = (event, key) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCopyKey(key);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                API Key
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {apiKeys.map((key) => (
              <tr key={key.id} className="hover:bg-gray-50">
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {key.name}
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-4">
                  <div className="text-sm text-gray-500 max-w-xs truncate">
                    {key.description || "No description provided"}
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-4">
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-800 max-w-xs truncate">
                      {showKey[key.id] ? (
                        <span className="break-all">{key.key}</span>
                      ) : (
                        <span className="select-none">
                          {"•".repeat(20)}
                        </span>
                      )}
                    </code>
                    <button
                      type="button"
                      className="px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors flex items-center justify-center flex-shrink-0"
                      tabIndex={0}
                      aria-label={`${showKey[key.id] ? "Hide" : "Show"} API key for ${key.name}`}
                      onClick={() => onToggleShowKey(key.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onToggleShowKey(key.id);
                        }
                      }}
                    >
                      {showKey[key.id] ? (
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
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                          <line x1="1" y1="1" x2="23" y2="23"></line>
                        </svg>
                      ) : (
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
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                      )}
                    </button>
                    <button
                      type="button"
                      className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors flex-shrink-0"
                      tabIndex={0}
                      aria-label={`Copy API key for ${key.name}`}
                      onClick={() => handleCopyKey(key.key)}
                      onKeyDown={(e) => handleCopyKeyKeyDown(e, key.key)}
                    >
                      Copy
                    </button>
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {new Date(key.createdAt).toLocaleDateString()}
                  </div>
                </td>
                <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className={`${!session || status === "unauthenticated" ? "text-gray-400 cursor-not-allowed" : "text-blue-600 hover:text-blue-900"} focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1`}
                      tabIndex={0}
                      aria-label={`Edit API key ${key.name}`}
                      disabled={!session || status === "unauthenticated"}
                      onClick={() => handleEdit(key)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleEdit(key);
                        }
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className={`${!session || status === "unauthenticated" ? "text-gray-400 cursor-not-allowed" : "text-red-600 hover:text-red-900"} focus:outline-none focus:ring-2 focus:ring-red-500 rounded px-2 py-1`}
                      tabIndex={0}
                      aria-label={`Delete API key ${key.name}`}
                      disabled={!session || status === "unauthenticated"}
                      onClick={() => handleDelete(key.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleDelete(key.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden divide-y divide-gray-200">
        {apiKeys.map((key) => (
          <div key={key.id} className="p-4 hover:bg-gray-50">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  {key.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {key.description || "No description provided"}
                </p>
              </div>
              <div className="flex gap-2 ml-2 flex-shrink-0">
                <button
                  type="button"
                  className={`${!session || status === "unauthenticated" ? "text-gray-400 cursor-not-allowed" : "text-blue-600 hover:text-blue-900"} focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1 text-xs`}
                  tabIndex={0}
                  aria-label={`Edit API key ${key.name}`}
                  disabled={!session || status === "unauthenticated"}
                  onClick={() => handleEdit(key)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleEdit(key);
                    }
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className={`${!session || status === "unauthenticated" ? "text-gray-400 cursor-not-allowed" : "text-red-600 hover:text-red-900"} focus:outline-none focus:ring-2 focus:ring-red-500 rounded px-2 py-1 text-xs`}
                  tabIndex={0}
                  aria-label={`Delete API key ${key.name}`}
                  disabled={!session || status === "unauthenticated"}
                  onClick={() => handleDelete(key.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleDelete(key.id);
                    }
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
            <div className="mb-3">
              <div className="text-xs text-gray-500 mb-1">API Key</div>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs bg-gray-100 px-2 py-1.5 rounded font-mono text-gray-800 break-all">
                  {showKey[key.id] ? (
                    <span>{key.key}</span>
                  ) : (
                    <span className="select-none">
                      {"•".repeat(20)}
                    </span>
                  )}
                </code>
                <button
                  type="button"
                  className="px-2 py-1.5 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors flex items-center justify-center flex-shrink-0"
                  tabIndex={0}
                  aria-label={`${showKey[key.id] ? "Hide" : "Show"} API key for ${key.name}`}
                  onClick={() => onToggleShowKey(key.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onToggleShowKey(key.id);
                    }
                  }}
                >
                  {showKey[key.id] ? (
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
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  ) : (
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
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  )}
                </button>
                <button
                  type="button"
                  className="px-3 py-1.5 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors flex-shrink-0"
                  tabIndex={0}
                  aria-label={`Copy API key for ${key.name}`}
                  onClick={() => handleCopyKey(key.key)}
                  onKeyDown={(e) => handleCopyKeyKeyDown(e, key.key)}
                >
                  Copy
                </button>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              Created: {new Date(key.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApiKeysTable;
