export const LoginView = {
  form: document.getElementById("loginForm"),
  email: document.getElementById("email"),
  password: document.getElementById("password"),
  message: document.getElementById("loginMessage"),

  getCredentials() {
    return {
      email: this.email.value.trim(),
      password: this.password.value.trim()
    };
  },

  showMessage(text, type = "error") {
    this.message.textContent = text;
    this.message.className = `message ${type}`;
  }
};
