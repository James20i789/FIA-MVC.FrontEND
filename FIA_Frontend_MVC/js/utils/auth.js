export function protectRoute(UserModel) {
  const user = UserModel.getSession();

  if (!user) {
    window.location.href = "login.html";
  }
}

export function setupLogout(UserModel) {
  const logoutBtn = document.getElementById("logoutBtn");

  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", event => {
    event.preventDefault();
    UserModel.logout();
    window.location.href = "login.html";
  });
}
