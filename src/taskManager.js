export function toggleTask(task) {
    return { ...task, completed: !task.completed };
  }

export function removeTask(tasks, taskId) {
    return tasks.filter(task => task.id !== taskId);
}

export function filterTasks(tasks, status) {
    switch (status) {
      case 'completed':
        return tasks.filter(task => task.completed === true);
      case 'pending':
        return tasks.filter(task => task.completed === false);
      default:
        return [...tasks]; 
    }
  }