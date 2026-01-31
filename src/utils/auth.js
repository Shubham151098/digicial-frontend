// ✅ Get JWT token
export const getToken = () => {
  return localStorage.getItem("token");
};

// ✅ Get normalized role (ROLE_ADMIN → ADMIN)
export const getRole = () => {
  const role = localStorage.getItem("role");
  return role ? role.replace("ROLE_", "") : null;
};

// ✅ Check authentication
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

// ✅ Logout safely
export const logout = () => {
  localStorage.clear();
  window.location.href = "/login";
};
