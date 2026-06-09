export const UserModel = {
  users: [
    {
      id: 1,
      name: "Administrador FIA",
      email: "admin@fia.edu.pe",
      password: "FIA2026Upeu",
      role: "Administrador"
    }
  ],

  login(email, password) {
    return this.users.find(
      user => user.email === email && user.password === password
    );
  },

  saveSession(user) {
    localStorage.setItem("fia_user", JSON.stringify(user));
  },

  getSession() {
    return JSON.parse(localStorage.getItem("fia_user"));
  },

  logout() {
    localStorage.removeItem("fia_user");
  }
};
