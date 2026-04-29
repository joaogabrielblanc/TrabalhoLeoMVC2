const model = {
  tasks: [],   // array que guarda todas as tarefas
  nextId: 1,   // contador para gerar IDs únicos

  addTask(description) {
    const task = {
      id: this.nextId++,       // incrementa o ID a cada tarefa
      description,             // texto da tarefa
      status: 'pending'        // status inicial sempre 'pending'
    };
    this.tasks.push(task);     // adiciona ao array
    return task;
  },

  removeTask(id) {
    // filter cria um novo array SEM o item com esse id
    this.tasks = this.tasks.filter(t => t.id !== id);
  },

  toggleTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      // alterna entre 'pending' e 'done'
      task.status = task.status === 'pending' ? 'done' : 'pending';
    }
  },

  getAll() { return this.tasks; }
};

const view = {
  render(tasks) {
    const list  = document.getElementById('taskList');
    const empty = document.getElementById('emptyMsg');

    // Atualiza os contadores no topo
    document.getElementById('totalCount').textContent   = tasks.length;
    document.getElementById('pendingCount').textContent = tasks.filter(t => t.status === 'pending').length;
    document.getElementById('doneCount').textContent    = tasks.filter(t => t.status === 'done').length;

    // Se não há tarefas, mostra mensagem vazia
    if (tasks.length === 0) {
      list.innerHTML = '';
      list.appendChild(empty);
      return;
    }

    // Para cada tarefa, gera um bloco de HTML com .map()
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
    `).join('');  // .join('') une todos os blocos em uma string só
  }
};

const controller = {

  add() {
    const input = document.getElementById('taskInput');
    const desc  = input.value.trim();  // .trim() remove espaços em branco
    if (!desc) return;                 // não adiciona se estiver vazio
    model.addTask(desc);               // 1. salva no Model
    input.value = '';                  // 2. limpa o campo
    view.render(model.getAll());       // 3. atualiza a View
  },

  remove(id) {
    model.removeTask(id);              // 1. remove do Model
    view.render(model.getAll());       // 2. atualiza a View
  },

  toggle(id) {
    model.toggleTask(id);             // 1. alterna status no Model
    view.render(model.getAll());      // 2. atualiza a View
  }

};

// Permite usar Enter para adicionar
document.getElementById('taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') controller.add();
});

// Renderiza a tela pela primeira vez (lista vazia)
view.render(model.getAll());