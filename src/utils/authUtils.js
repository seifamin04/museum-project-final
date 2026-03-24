/**
 * Clears all auth data from localStorage and redirects to login.
 * Call this when API returns 401 or 403 (invalid/expired session).
 */
export function clearAuthAndRedirect(navigate) {
  localStorage.removeItem("token");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userRole");
  if (navigate) {
    navigate("/login", { replace: true });
  } else {
    window.location.href = "/login";
  }
}
