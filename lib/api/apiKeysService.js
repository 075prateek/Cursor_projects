const API_BASE_URL = "/api/api-keys";

/**
 * Get default fetch options with credentials to send JWT session
 */
function getFetchOptions(options = {}) {
  return {
    ...options,
    credentials: "include", // Include cookies (JWT session) in requests
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };
}

export const fetchApiKeys = async () => {
  try {
    const response = await fetch(API_BASE_URL, getFetchOptions());
    const result = await response.json();

    if (result.success) {
      return { success: true, data: result.data };
    } else {
      return { success: false, error: result.error || "Failed to fetch API keys" };
    }
  } catch (error) {
    console.error("Error fetching API keys:", error);
    return { success: false, error: "Failed to fetch API keys" };
  }
};

export const createApiKey = async (apiKeyData) => {
  try {
    const response = await fetch(
      API_BASE_URL,
      getFetchOptions({
        method: "POST",
        body: JSON.stringify(apiKeyData),
      })
    );

    const result = await response.json();

    if (result.success) {
      return { success: true, data: result.data };
    } else {
      return { success: false, error: result.error || "Failed to create API key" };
    }
  } catch (error) {
    console.error("Error creating API key:", error);
    return { success: false, error: "Failed to create API key" };
  }
};

export const updateApiKey = async (id, apiKeyData) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/${id}`,
      getFetchOptions({
        method: "PUT",
        body: JSON.stringify(apiKeyData),
      })
    );

    const result = await response.json();

    if (result.success) {
      return { success: true, data: result.data };
    } else {
      return { success: false, error: result.error || "Failed to update API key" };
    }
  } catch (error) {
    console.error("Error updating API key:", error);
    return { success: false, error: "Failed to update API key" };
  }
};

export const deleteApiKey = async (id) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/${id}`,
      getFetchOptions({
        method: "DELETE",
      })
    );

    const result = await response.json();

    if (result.success) {
      return { success: true };
    } else {
      return { success: false, error: result.error || "Failed to delete API key" };
    }
  } catch (error) {
    console.error("Error deleting API key:", error);
    return { success: false, error: "Failed to delete API key" };
  }
};
