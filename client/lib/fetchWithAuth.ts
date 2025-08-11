import { useAuthToken } from "../hooks/useAuthToken";

export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const { getToken } = useAuthToken();
  const token = getToken();
  const headers = {
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  return fetch(url, { ...options, headers });
}
