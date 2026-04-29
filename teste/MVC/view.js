const view = {
  render(tasks) {
    const list  = document.getElementById('taskList');
    const empty = document.getElementById('emptyMsg');

    document.getElementById('totalCount').textContent   = tasks.length;
    document.getElementById('pendingCount').textContent = tasks.filter(t => t.status === 'pending').length;
    document.getElementById('doneCount').textContent    = tasks.filter(t => t.status === 'done').length;

    if (tasks.length === 0) {
      list.innerHTML = '';
      list.appendChild(empty);
      return;
    }

    list.innerHTML = tasks.map(task => `
      <div class="task-item ${task.status === 'done' ? 'done' : ''}">

        <input
          type="checkbox"
          ${task.status === 'done' ? 'checked' : ''}
          onchange="controller.toggle(${task.id})"
        />

        <span>${task.description}</span>

        <span class="badge badge-${task.status}">
          ${task.status === 'done' ? 'Concluída' : 'Pendente'}
        </span>

        <button onclick="controller.remove(${task.id})">✕</button>

      </div>
    `).join('');
  }
};