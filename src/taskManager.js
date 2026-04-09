export function toggleTask(task) {
    return { ...task, completed: !task.completed };
  }