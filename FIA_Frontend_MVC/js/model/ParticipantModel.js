export const ParticipantModel = {
  key: "fia_participants",

  getAll() {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : [
      {
        id: 1,
        name: "Ana Torres",
        email: "ana@fia.edu.pe",
        school: "Ingeniería de Sistemas",
        type: "Estudiante"
      },
      {
        id: 2,
        name: "Luis Ramos",
        email: "luis@fia.edu.pe",
        school: "Arquitectura",
        type: "Docente"
      }
    ];
  },

  saveAll(participants) {
    localStorage.setItem(this.key, JSON.stringify(participants));
  },

  create(participant) {
    const participants = this.getAll();
    participant.id = Date.now();
    participants.push(participant);
    this.saveAll(participants);
  },

  update(id, newData) {
    const participants = this.getAll().map(item =>
      item.id === Number(id) ? { ...item, ...newData } : item
    );
    this.saveAll(participants);
  },

  delete(id) {
    const participants = this.getAll().filter(item => item.id !== Number(id));
    this.saveAll(participants);
  }
};
