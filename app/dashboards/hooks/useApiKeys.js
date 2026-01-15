import { useState, useEffect } from "react";
import { fetchApiKeys, createApiKey, updateApiKey, deleteApiKey } from "../../../lib/api/apiKeysService";

export const useApiKeys = () => {
  const [apiKeys, setApiKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadApiKeys = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchApiKeys();

      if (result.success) {
        setApiKeys(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError("Failed to fetch API keys");
      console.error("Error loading API keys:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (apiKeyData) => {
    const result = await createApiKey(apiKeyData);
    if (result.success) {
      await loadApiKeys();
    }
    return result;
  };

  const handleUpdate = async (id, apiKeyData) => {
    const result = await updateApiKey(id, apiKeyData);
    if (result.success) {
      await loadApiKeys();
    }
    return result;
  };

  const handleDelete = async (id) => {
    const result = await deleteApiKey(id);
    if (result.success) {
      await loadApiKeys();
    }
    return result;
  };

  useEffect(() => {
    loadApiKeys();
  }, []);

  return {
    apiKeys,
    loading,
    error,
    loadApiKeys,
    handleCreate,
    handleUpdate,
    handleDelete,
  };
};
