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

  export function countTasks(tasks) {
    return tasks.length;
  }
  
  export function countCompleted(tasks) {
    // Filtramos as concluídas e contamos o tamanho do array resultante
    return tasks.filter(t => t.completed).length;
  }
  
  export function countPending(tasks) {
    // Filtramos as NÃO concluídas e contamos
    return tasks.filter(t => !t.completed).length;
  }