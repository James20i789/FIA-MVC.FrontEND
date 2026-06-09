import { UserModel } from "../model/UserModel.js";
import { LoginView } from "../view/LoginView.js";

LoginView.form.addEventListener("submit", event => {
  event.preventDefault();

  const { email, password } = LoginView.getCredentials();
  const user = UserModel.login(email, password);

  if (!user) {
    LoginView.showMessage("Credenciales incorrectas. Intenta nuevamente.", "error");
    return;
  }

  UserModel.saveSession(user);
  LoginView.showMessage("Ingreso correcto. Redirigiendo...", "success");

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 600);
});
