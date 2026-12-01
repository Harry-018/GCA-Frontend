import { create } from "zustand";
import { persist } from "zustand/middleware";

const STORAGE_KEY = "authSession";
const LEGACY_STORAGE_KEY = "authLocalStorage";

// Remove the legacy storage entry that may still contain a bearer token.
if (typeof window !== "undefined") {
  window.localStorage.removeItem(LEGACY_STORAGE_KEY);
}

const authStore = create(
  persist(
    (set) => ({
      user: null,

      login: (user) => {
        set({
          user,
        });
      },

      logout: () => {
        set({
          user: null,
        });
      },
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({ user: state.user }),
    },
  ),
);

export default authStore;
