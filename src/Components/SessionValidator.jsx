import { useEffect } from "react";
import authStore from "../stores/authStore.js";
import { authMe } from "../loaders/services/authlogin.js";

/**
 * Replaces the persisted user (a UI hint stored in localStorage) with the
 * current database state from the HttpOnly session cookie.
 *
 * The backend remains the security boundary. This only prevents stale or
 * tampered values from showing the wrong UI.
 */
const SessionValidator = () => {
  const user = authStore((state) => state.user);
  const login = authStore((state) => state.login);
  const logout = authStore((state) => state.logout);

  const userId = user?.user_id;

  useEffect(() => {
    if (!userId) return undefined;

    let cancelled = false;

    const validate = async () => {
      try {
        const response = await authMe();
        const payload = response.data?.data ?? {};
        const freshUser = payload.user ?? payload;

        if (!cancelled && freshUser?.user_id) {
          login(freshUser);
        }
      } catch (error) {
        if (cancelled) return;

        // Only an explicit 401 means the cookie is gone/invalid. Network
        // errors should not sign the user out.
        if (error.response?.status === 401) {
          logout();
        }
      }
    };

    validate();

    return () => {
      cancelled = true;
    };
  }, [userId, login, logout]);

  return null;
};

export default SessionValidator;
