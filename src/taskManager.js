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
    return tasks.filter(t => t.completed).length;
  }
  
  export function countPending(tasks) {
    return tasks.filter(t => !t.completed).length;
  }

  export function createTask(title, priority = 'medium') {
    return {
      id: Date.now(),
      title,
      completed: false,
      priority
    };
  }

  export function searchTasks(tasks, query) {
    if (!query) return [...tasks];
  
    const lowerQuery = query.toLowerCase();
  
    return tasks.filter(task => 
      task.title.toLowerCase().includes(lowerQuery)
    );
  }

  export function validatePriority(priority) {
    const validPriorities = ['low', 'medium', 'high'];
    return validPriorities.includes(priority);
  }
  
  export function filterByPriority(tasks, priority) {
    return tasks.filter(t => t.priority === priority);
  }

  export function isDuplicate(tasks, title) {
    const normalizedTitle = title.trim().toLowerCase();
    
    return tasks.some(task => task.title.trim().toLowerCase() === normalizedTitle);
  }

  export function addTask(tasks, title) {
    if (isDuplicate(tasks, title)) {
      throw new Error('Tarefa duplicada');
    }
    return [...tasks, { id: Date.now(), title, completed: false }];
  }

  export function sortTasks(tasks) {
    return [...tasks].sort((a, b) => {
      if (a.completed === b.completed) return 0;
      return a.completed ? 1 : -1;
    });
  }