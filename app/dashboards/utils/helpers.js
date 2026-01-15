export const generateApiKey = () => {
  const prefix = "sk-";
  const randomPart1 = Math.random().toString(36).substring(2, 15);
  const randomPart2 = Math.random().toString(36).substring(2, 15);
  const randomPart3 = Math.random().toString(36).substring(2, 15);
  return `${prefix}${randomPart1}${randomPart2}${randomPart3}`;
};

export const filterApiKeys = (apiKeys, searchQuery) => {
  if (!searchQuery.trim()) {
    return apiKeys;
  }

  const query = searchQuery.toLowerCase();
  return apiKeys.filter(
    (key) =>
      key.name.toLowerCase().includes(query) ||
      key.description?.toLowerCase().includes(query) ||
      key.key.toLowerCase().includes(query)
  );
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error("Failed to copy to clipboard:", error);
    return false;
  }
};
