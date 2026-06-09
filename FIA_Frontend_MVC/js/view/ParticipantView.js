export const ParticipantView = {
  form: document.getElementById("participantForm"),
  id: document.getElementById("participantId"),
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  school: document.getElementById("school"),
  type: document.getElementById("type"),
  table: document.getElementById("participantTable"),

  getFormData() {
    return {
      name: this.name.value.trim(),
      email: this.email.value.trim(),
      school: this.school.value,
      type: this.type.value
    };
  },

  fillForm(participant) {
    this.id.value = participant.id;
    this.name.value = participant.name;
    this.email.value = participant.email;
    this.school.value = participant.school;
    this.type.value = participant.type;
  },

  clearForm() {
    this.id.value = "";
    this.form.reset();
  },

  render(participants) {
    this.table.innerHTML = participants.map(item => `
      <tr>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>${item.school}</td>
        <td>${item.type}</td>
        <td>
          <div class="table-actions">
            <button class="btn btn-light btn-small" data-action="edit" data-id="${item.id}">Editar</button>
            <button class="btn btn-danger btn-small" data-action="delete" data-id="${item.id}">Eliminar</button>
          </div>
        </td>
      </tr>
    `).join("");
  }
};
