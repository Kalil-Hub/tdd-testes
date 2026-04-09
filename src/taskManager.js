export function toggleTask(task) {
    return { ...task, completed: !task.completed };
  }

export function removeTask(tasks, taskId) {
    return tasks.filter(task => task.id !== taskId);
}