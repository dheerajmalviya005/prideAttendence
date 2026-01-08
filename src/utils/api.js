export const API_BASE = "http://192.168.30.229:8000";

export async function apiFetch(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, options);
    return await response.json();
  } catch (err) {
    throw new Error("Network error: " + err.message);
  }
}
