export const ActivityModel = {
  key: "fia_activities",

  getAll() {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : [
      {
        id: 1,
        title: "Feria de Proyectos FIA",
        date: "2026-06-15",
        category: "Feria académica",
        description: "Presentación de proyectos desarrollados por estudiantes."
      },
      {
        id: 2,
        title: "Taller de Innovación Digital",
        date: "2026-06-20",
        category: "Taller",
        description: "Espacio para aprender herramientas digitales aplicadas."
      }
    ];
  },

  saveAll(activities) {
    localStorage.setItem(this.key, JSON.stringify(activities));
  },

  create(activity) {
    const activities = this.getAll();
    activity.id = Date.now();
    activities.push(activity);
    this.saveAll(activities);
  }
};
