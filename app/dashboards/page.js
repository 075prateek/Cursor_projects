"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AppLayout from "../components/AppLayout";
import Toast from "./components/Toast";
import DashboardHeader from "./components/DashboardHeader";
import SearchBar from "./components/SearchBar";
import LoadingState from "./components/LoadingState";
import EmptyState from "./components/EmptyState";
import ApiKeysTable from "./components/ApiKeysTable";
import ApiKeyModal from "./components/ApiKeyModal";
import { useApiKeys } from "./hooks/useApiKeys";
import { useToast } from "./hooks/useToast";
import { filterApiKeys } from "./utils/helpers";

const DashboardsPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const {
    apiKeys,
    loading,
    handleCreate,
    handleUpdate,
    handleDelete,
  } = useApiKeys();

  const { toast, showToast, hideToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showKey, setShowKey] = useState({});

  const toggleShowKey = (id) => {
    setShowKey((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleOpenModal = (key = null) => {
    if (!session || status === "unauthenticated") {
      showToast("Please sign in to create or edit API keys", "error");
      return;
    }
    setEditingKey(key);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingKey(null);
  };

  const handleSubmit = async (formData) => {
    if (!formData.name.trim() || !formData.key.trim()) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    const result = editingKey
      ? await handleUpdate(editingKey.id, formData)
      : await handleCreate(formData);

    if (result.success) {
      showToast(
        editingKey
          ? "API key updated successfully"
          : "API key created successfully",
        "success"
      );
      handleCloseModal();
    } else {
      showToast(result.error || "Operation failed", "error");
    }
  };


  const filteredApiKeys = filterApiKeys(apiKeys, searchQuery);

  const handleDeleteKey = async (id) => {
    if (!session || status === "unauthenticated") {
      showToast("Please sign in to delete API keys", "error");
      return;
    }

    const keyToDelete = apiKeys.find((key) => key.id === id);
    if (
      window.confirm(
        `Are you sure you want to delete the API key "${keyToDelete?.name}"? This action cannot be undone.`
      )
    ) {
      const result = await handleDelete(id);
      if (result.success) {
        showToast("API key deleted successfully", "error");
      } else {
        showToast(result.error || "Failed to delete API key", "error");
      }
    }
  };

  return (
    <AppLayout>
      <div className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <Toast toast={toast} onClose={hideToast} />

          {!session && status === "unauthenticated" && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <svg
                  width="20"
                  height="20"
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
                <p className="text-sm font-medium text-yellow-800">
                  Please sign in to create, edit, or delete API keys
                </p>
              </div>
            </div>
          )}

          <DashboardHeader
            onCreateClick={() => handleOpenModal()}
          />

          {apiKeys.length > 0 && (
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          )}

          {loading ? (
            <LoadingState />
          ) : apiKeys.length === 0 ? (
            <EmptyState
              type="empty"
              onCreateClick={() => handleOpenModal()}
            />
          ) : filteredApiKeys.length === 0 ? (
            <EmptyState
              type="no-results"
              onClearSearch={() => setSearchQuery("")}
            />
          ) : (
            <ApiKeysTable
              apiKeys={filteredApiKeys}
              showKey={showKey}
              onToggleShowKey={toggleShowKey}
              onEdit={handleOpenModal}
              onDelete={handleDeleteKey}
              onCopy={showToast}
            />
          )}

          <ApiKeyModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            editingKey={editingKey}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </AppLayout>
  );
};

export default DashboardsPage;
