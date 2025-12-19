const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const analyzeFollowers = async (followersFile, followingFile) => {
  const formData = new FormData();
  formData.append('followers', followersFile);
  formData.append('following', followingFile);

  const response = await fetch(`${API_BASE_URL}/api/analyze`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to analyze followers');
  }

  return response.json();
};
