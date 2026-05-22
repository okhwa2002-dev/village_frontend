import { defineStore } from "pinia";
import { ref, computed } from "vue";

interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "farmer" | "admin";
}

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const accessToken = ref<string | null>(localStorage.getItem("accessToken"));

  const isLoggedIn = computed(() => !!accessToken.value);

  function setAuth(newUser: User, token: string) {
    user.value = newUser;
    accessToken.value = token;
    localStorage.setItem("accessToken", token);
  }

  function logout() {
    user.value = null;
    accessToken.value = null;
    localStorage.removeItem("accessToken");
  }

  return { user, accessToken, isLoggedIn, setAuth, logout };
});
