export const DashboardView = {
  totalParticipantes: document.getElementById("totalParticipantes"),
  totalActividades: document.getElementById("totalActividades"),
  porcentajeAsistencia: document.getElementById("porcentajeAsistencia"),
  barList: document.getElementById("barList"),
  activityList: document.getElementById("activityList"),

  renderMetrics(participants, activities) {
    this.totalParticipantes.textContent = participants.length;
    this.totalActividades.textContent = activities.length;
    this.porcentajeAsistencia.textContent = `${Math.min(95, 60 + participants.length * 5)}%`;
  },

  renderBars(data) {
    this.barList.innerHTML = data.map(item => `
      <div class="bar-item">
        <div class="bar-title">
          <span>${item.name}</span>
          <span>${item.value}%</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${item.value}%"></div>
        </div>
      </div>
    `).join("");
  },

  renderActivities(activities) {
    this.activityList.innerHTML = activities.slice(-5).reverse().map(activity => `
      <li>
        <strong>${activity.title}</strong><br>
        <span>${activity.category} | ${activity.date}</span>
      </li>
    `).join("");
  }
};
