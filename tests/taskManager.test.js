import { describe, it, expect } from 'vitest';
import { toggleTask } from '../src/taskManager';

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