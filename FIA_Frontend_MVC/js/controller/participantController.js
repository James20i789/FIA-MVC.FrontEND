import { UserModel } from "../model/UserModel.js";
import { ParticipantModel } from "../model/ParticipantModel.js";
import { ParticipantView } from "../view/ParticipantView.js";
import { protectRoute, setupLogout } from "../utils/auth.js";

protectRoute(UserModel);
setupLogout(UserModel);

const clearBtn = document.getElementById("clearBtn");

function loadParticipants() {
  ParticipantView.render(ParticipantModel.getAll());
}

ParticipantView.form.addEventListener("submit", event => {
  event.preventDefault();

  const data = ParticipantView.getFormData();
  const id = ParticipantView.id.value;

  if (id) {
    ParticipantModel.update(id, data);
  } else {
    ParticipantModel.create(data);
  }

  ParticipantView.clearForm();
  loadParticipants();
});

ParticipantView.table.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  const participants = ParticipantModel.getAll();
  const participant = participants.find(item => item.id === id);

  if (action === "edit") {
    ParticipantView.fillForm(participant);
  }

  if (action === "delete") {
    const confirmDelete = confirm("¿Deseas eliminar este participante?");
    if (confirmDelete) {
      ParticipantModel.delete(id);
      loadParticipants();
    }
  }
});

clearBtn.addEventListener("click", () => ParticipantView.clearForm());

loadParticipants();
