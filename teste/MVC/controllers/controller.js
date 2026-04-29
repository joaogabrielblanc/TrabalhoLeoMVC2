const controller = {

  add() {
    const input = document.getElementById('taskInput');
    const desc  = input.value.trim();

    if (!desc) return;

    model.addTask(desc);
    input.value = '';
    view.render(model.getAll());
  },

  remove(id) {
    model.removeTask(id);
    view.render(model.getAll());
  },

  toggle(id) {
    model.toggleTask(id);
    view.render(model.getAll());
  }

};

// Evento Enter
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('taskInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') controller.add();
  });

  view.render(model.getAll());
});