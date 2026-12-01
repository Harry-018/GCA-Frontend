import authStore from "../stores/authStore.js";
import { authLogout } from "../loaders/services/authlogin.js";
import { queryClient } from "./queryClient.js";

/**
 * Identity of the current authenticated session.
 *
 * Uses the user id/email when available so a logout, expiry or switch to
 * another user is detected without depending on one exact shape of the
 * backend user object.
 */
export const getSessionIdentity = (user) => {
  if (!user) return null;

  return String(user.user_id ?? user.id ?? user.email ?? user.role);
};

/**
 * Drop every cached query/mutation after cancelling in-flight requests.
 *
 * Call this only when no protected query observers are mounted (for example
 * from an effect after the logout navigation committed). Clearing while a
 * protected page is still mounted makes its observers rebuild empty queries
 * and refetch, which loops into the 401 session modal.
 */
export const clearSessionQueries = () => {
  queryClient.cancelQueries();
  queryClient.clear();
};

/** End the current session. Cache cleanup is handled by SessionCacheGuard. */
export const endSession = async () => {
  // Clear local state immediately so the UI never stays logged in, even if the
  // network request fails or is cancelled by a navigation.
  authStore.getState().logout();

  try {
    // The backend owns the HttpOnly cookie, so this request is what actually
    // clears it. Await it when the caller is about to do a full page load.
    await authLogout();
  } catch {
    // The cookie will still expire on its own when the JWT lifetime ends.
  }
};
