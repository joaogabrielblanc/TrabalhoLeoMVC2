const model = {
  tasks: [],
  nextId: 1,

  addTask(description) {
    const task = {
      id: this.nextId++,
      description,
      status: 'pending'
    };
    this.tasks.push(task);
    return task;
  },

  removeTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  },

  toggleTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.status = task.status === 'pending' ? 'done' : 'pending';
    }
  },

  getAll() {
    return this.tasks;
  }
};