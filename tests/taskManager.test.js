import { describe, it, expect } from 'vitest';
import { 
    toggleTask, 
    removeTask, 
    filterTasks, 
    countTasks, 
    countCompleted, 
    countPending,
    createTask,
    validatePriority,
    filterByPriority,
    isDuplicate,
    addTask,
    sortTasks,
    searchTasks
  } from '../src/taskManager';

describe('Exercício A: toggleTask', () => {
  it('deve alternar completed de false para true', () => {
    const task = { id: 1, title: 'Aula', completed: false };
    const result = toggleTask(task);
    expect(result.completed).toBe(true);
  });

  it('deve retornar um novo objeto (imutabilidade)', () => {
    const task = { id: 1, title: 'Aula', completed: false };
    const result = toggleTask(task);
    expect(result).not.toBe(task); 
  });
});

describe('Exercício 1: removeTask', () => {
    const mockTasks = [
      { id: 1, title: 'Tarefa 1', completed: false },
      { id: 2, title: 'Tarefa 2', completed: true }
    ];
  
    it('deve remover a tarefa correta pelo ID', () => {
      const result = removeTask(mockTasks, 1);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe(2);
    });
  
    it('deve retornar um novo array (imutabilidade)', () => {
      const result = removeTask(mockTasks, 1);
      expect(result).not.toBe(mockTasks); 
        });
  
    it('deve retornar a lista completa se o ID não existir', () => {
      const result = removeTask(mockTasks, 99);
      expect(result).toHaveLength(2);
    });
  
    it('deve retornar array vazio se a lista de entrada for vazia', () => {
      expect(removeTask([], 1)).toEqual([]);
    });
  });

  describe('Exercício 2: filterTasks', () => {
    const mockTasks = [
      { id: 1, title: 'Fazer café', completed: true },
      { id: 2, title: 'Estudar TDD', completed: false },
      { id: 3, title: 'Lavar louça', completed: false }
    ];
  
    it('deve retornar todas as tarefas quando o filtro for "all"', () => {
      const result = filterTasks(mockTasks, 'all');
      expect(result).toHaveLength(3);
    });
  
    it('deve retornar apenas as concluídas quando o filtro for "completed"', () => {
      const result = filterTasks(mockTasks, 'completed');
      expect(result).toHaveLength(1);
      expect(result[0].completed).toBe(true);
    });
  
    it('deve retornar apenas as pendentes quando o filtro for "pending"', () => {
      const result = filterTasks(mockTasks, 'pending');
      expect(result).toHaveLength(2);
      expect(result.every(t => t.completed === false)).toBe(true);
    });
  
    it('deve retornar todas se o filtro for desconhecido', () => {
      const result = filterTasks(mockTasks, 'qualquer-coisa');
      expect(result).toHaveLength(3);
    });
  
    it('deve retornar um novo array (imutabilidade)', () => {
      const result = filterTasks(mockTasks, 'all');
      expect(result).not.toBe(mockTasks);
    });
  });

  describe('Exercício 3: Funções de Contagem', () => {
    const mockTasks = [
      { id: 1, title: 'A', completed: true },
      { id: 2, title: 'B', completed: false },
      { id: 3, title: 'C', completed: false }
    ];
  
    it('countTasks deve retornar o total de tarefas', () => {
      expect(countTasks(mockTasks)).toBe(3);
      expect(countTasks([])).toBe(0);
    });
  
    it('countCompleted deve contar apenas as concluídas', () => {
      expect(countCompleted(mockTasks)).toBe(1);
      expect(countCompleted([])).toBe(0);
    });
  
    it('countPending deve contar apenas as pendentes', () => {
      expect(countPending(mockTasks)).toBe(2);
      expect(countPending([])).toBe(0);
    });
  });

  describe('Exercício 4: Prioridades', () => {
    it('createTask deve incluir prioridade (padrão medium)', () => {
      const task = createTask('Lavar carro');
      expect(task.priority).toBe('medium');
    });
  
    it('createTask deve aceitar uma prioridade específica', () => {
      const task = createTask('Estudar', 'high');
      expect(task.priority).toBe('high');
    });
  
    it('validatePriority deve validar corretamente os valores', () => {
      expect(validatePriority('low')).toBe(true);
      expect(validatePriority('high')).toBe(true);
      expect(validatePriority('urgente')).toBe(false);
    });
  
    it('filterByPriority deve filtrar tarefas pela prioridade', () => {
      const tasks = [
        { title: 'A', priority: 'high' },
        { title: 'B', priority: 'low' }
      ];
      const result = filterByPriority(tasks, 'high');
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('A');
    });
  });

  describe('Exercício 5: Impedir Duplicadas', () => {
    const tasks = [{ id: 1, title: 'Estudar', completed: false }];
  
    it('isDuplicate deve retornar true para títulos iguais', () => {
      expect(isDuplicate(tasks, 'Estudar')).toBe(true);
    });
  
    it('isDuplicate deve ignorar maiúsculas/minúsculas e espaços extras', () => {
      expect(isDuplicate(tasks, '  estudar  ')).toBe(true);
    });
  
    it('isDuplicate deve retornar false para títulos diferentes', () => {
      expect(isDuplicate(tasks, 'Trabalhar')).toBe(false);
    });
  
    it('addTask deve lançar erro se a tarefa for duplicada', () => {
        const tasks = [{ id: 1, title: 'Estudar', completed: false }];
            expect(() => addTask(tasks, 'Estudar')).toThrow('Tarefa duplicada');
      });
    });

    describe('Exercício 6: Ordenação', () => {
        it('deve colocar tarefas pendentes ANTES das concluídas', () => {
          const tasks = [
            { id: 1, title: 'Tarefa A', completed: true },
            { id: 2, title: 'Tarefa B', completed: false },
            { id: 3, title: 'Tarefa C', completed: false }
          ];
          
          const result = sortTasks(tasks);
          
          expect(result[0].completed).toBe(false);
          expect(result[1].completed).toBe(false);
          expect(result[2].completed).toBe(true);
        });
      
        it('deve manter a imutabilidade (retornar um novo array)', () => {
          const tasks = [{ title: 'X', completed: true }];
          const result = sortTasks(tasks);
          expect(result).not.toBe(tasks); 
        });
      });

      describe('Exercício 7: Busca por texto', () => {
        const mockTasks = [
          { id: 1, title: 'Estudar JavaScript', completed: false },
          { id: 2, title: 'Lavar a louça', completed: true },
          { id: 3, title: 'Testar o código', completed: false }
        ];
      
        it('deve encontrar tarefas que contenham o texto da busca', () => {
          const result = searchTasks(mockTasks, 'est');
          // Deve encontrar "Estudar JavaScript" e "Testar o código"
          expect(result).toHaveLength(2);
        });
      
        it('deve ignorar maiúsculas e minúsculas (case-insensitive)', () => {
          const result = searchTasks(mockTasks, 'EST');
          expect(result).toHaveLength(2);
        });
      
        it('deve retornar um array vazio se não encontrar correspondências', () => {
          const result = searchTasks(mockTasks, 'futebol');
          expect(result).toEqual([]);
        });
      
        it('deve retornar todas as tarefas se a busca for uma string vazia', () => {
          const result = searchTasks(mockTasks, '');
          expect(result).toHaveLength(3);
        });
      });