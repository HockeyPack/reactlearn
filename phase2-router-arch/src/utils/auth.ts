export const authProvider = {
  isAuthenticated: false,
  signin(callback: VoidFunction) {
    authProvider.isAuthenticated = true;
    localStorage.setItem("fake_auth", "true");
    setTimeout(callback, 500); // fake async
  },
  signout(callback: VoidFunction) {
    authProvider.isAuthenticated = false;
    localStorage.removeItem("fake_auth");
    setTimeout(callback, 500);
  },
  checkAuth() {
    authProvider.isAuthenticated = localStorage.getItem("fake_auth") === "true";
    return authProvider.isAuthenticated;
  }
};
