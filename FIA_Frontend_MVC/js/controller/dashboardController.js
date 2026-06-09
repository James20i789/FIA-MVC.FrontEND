import { UserModel } from "../model/UserModel.js";
import { ParticipantModel } from "../model/ParticipantModel.js";
import { ActivityModel } from "../model/ActivityModel.js";
import { DashboardView } from "../view/DashboardView.js";
import { protectRoute, setupLogout } from "../utils/auth.js";

protectRoute(UserModel);
setupLogout(UserModel);

const refreshBtn = document.getElementById("refreshBtn");

function loadDashboard() {
  const participants = ParticipantModel.getAll();
  const activities = ActivityModel.getAll();

  const bars = [
    { name: "Ingeniería de Sistemas", value: 85 },
    { name: "Arquitectura", value: 70 },
    { name: "Ingeniería Civil", value: 62 },
    { name: "Ingeniería Ambiental", value: 58 },
    { name: "Ingeniería Industrial", value: 76 }
  ];

  DashboardView.renderMetrics(participants, activities);
  DashboardView.renderBars(bars);
  DashboardView.renderActivities(activities);
}

refreshBtn.addEventListener("click", loadDashboard);
loadDashboard();
