import { describe, it, expect } from 'vitest';
import { toggleTask, removeTask } from '../src/taskManager';

describe('Exercício A: toggleTask', () => {
  it('deve alternar completed de false para true', () => {
    const task = { id: 1, title: 'Aula', completed: false };
    const result = toggleTask(task);
    expect(result.completed).toBe(true);
  });

  it('deve retornar um novo objeto (imutabilidade)', () => {
    const task = { id: 1, title: 'Aula', completed: false };
    const result = toggleTask(task);
    expect(result).not.toBe(task); // Verifica se não é o mesmo endereço de memória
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
      expect(result).not.toBe(mockTasks); // Garante que não alterou o original
    });
  
    it('deve retornar a lista completa se o ID não existir', () => {
      const result = removeTask(mockTasks, 99);
      expect(result).toHaveLength(2);
    });
  
    it('deve retornar array vazio se a lista de entrada for vazia', () => {
      expect(removeTask([], 1)).toEqual([]);
    });
  });