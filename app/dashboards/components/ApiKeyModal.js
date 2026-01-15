"use client";

import { useState, useEffect } from "react";
import { generateApiKey } from "../utils/helpers";

const ApiKeyModal = ({ isOpen, onClose, editingKey, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    key: "",
  });

  useEffect(() => {
    if (isOpen) {
      if (editingKey) {
        setFormData({
          name: editingKey.name,
          description: editingKey.description,
          key: editingKey.key,
        });
      } else {
        setFormData({
          name: "",
          description: "",
          key: generateApiKey(),
        });
      }
    }
  }, [isOpen, editingKey]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.key.trim()) {
      return;
    }
    onSubmit(formData);
  };

  const handleGenerateKey = () => {
    setFormData((prev) => ({
      ...prev,
      key: generateApiKey(),
    }));
  };

  const handleGenerateKeyKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleGenerateKey();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-md w-full p-4 sm:p-6 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2
            id="modal-title"
            className="text-xl sm:text-2xl font-bold text-gray-900"
          >
            {editingKey ? "Edit API Key" : "Create New API Key"}
          </h2>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 rounded p-1"
            tabIndex={0}
            aria-label="Close modal"
            onClick={onClose}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClose();
              }
            }}
          >
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              tabIndex={0}
              aria-label="API key name"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              tabIndex={0}
              aria-label="API key description"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="key"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              API Key <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="key"
                name="key"
                value={formData.key}
                onChange={handleInputChange}
                required
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                tabIndex={0}
                aria-label="API key value"
              />
              {!editingKey && (
                <button
                  type="button"
                  className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors"
                  tabIndex={0}
                  aria-label="Generate new API key"
                  onClick={handleGenerateKey}
                  onKeyDown={handleGenerateKeyKeyDown}
                >
                  Generate
                </button>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-end">
            <button
              type="button"
              className="w-full sm:w-auto px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
              tabIndex={0}
              aria-label="Cancel"
              onClick={onClose}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClose();
                }
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              tabIndex={0}
              aria-label={editingKey ? "Update API key" : "Create API key"}
            >
              {editingKey ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApiKeyModal;
