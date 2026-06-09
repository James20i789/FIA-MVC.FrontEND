export const ActivityView = {
  form: document.getElementById("activityForm"),
  title: document.getElementById("title"),
  date: document.getElementById("date"),
  category: document.getElementById("category"),
  description: document.getElementById("description"),
  cards: document.getElementById("activityCards"),

  getFormData() {
    return {
      title: this.title.value.trim(),
      date: this.date.value,
      category: this.category.value,
      description: this.description.value.trim()
    };
  },

  clearForm() {
    this.form.reset();
  },

  render(activities) {
    this.cards.innerHTML = activities.slice().reverse().map(item => `
      <article class="activity-card">
        <span>${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <small>Fecha: ${item.date}</small>
      </article>
    `).join("");
  }
};
