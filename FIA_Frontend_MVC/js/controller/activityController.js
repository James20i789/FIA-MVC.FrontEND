import { UserModel } from "../model/UserModel.js";
import { ActivityModel } from "../model/ActivityModel.js";
import { ActivityView } from "../view/ActivityView.js";
import { protectRoute, setupLogout } from "../utils/auth.js";

protectRoute(UserModel);
setupLogout(UserModel);

function loadActivities() {
  ActivityView.render(ActivityModel.getAll());
}

ActivityView.form.addEventListener("submit", event => {
  event.preventDefault();

  const data = ActivityView.getFormData();
  ActivityModel.create(data);

  ActivityView.clearForm();
  loadActivities();
});

loadActivities();
