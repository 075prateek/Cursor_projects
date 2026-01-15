"use client";

import { useState } from "react";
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

  const handleDeleteKey = async (id) => {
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

  const filteredApiKeys = filterApiKeys(apiKeys, searchQuery);

  return (
    <AppLayout>
      <div className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <Toast toast={toast} onClose={hideToast} />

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
