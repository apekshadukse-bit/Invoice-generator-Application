import { useEffect } from "react";

export function useAuthToken() {
  // Get token from localStorage
  const getToken = () => localStorage.getItem("jwt_token");

  // Set token to localStorage
  const setToken = (token: string) => {
    localStorage.setItem("jwt_token", token);
  };

  // Remove token from localStorage
  const removeToken = () => {
    localStorage.removeItem("jwt_token");
  };

  return { getToken, setToken, removeToken };
}
