// src/tasks/tasks.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.interface';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  constructor() {
    // Criando 3 tarefas iniciais
    this.createTask('Estudar NestJS', 'Aprender sobre módulos, serviços e controllers.');
    this.createTask('Fazer exercícios', '30 minutos de corrida.');
    this.createTask('Ler livro', 'Ler 20 páginas do livro Clean Code.');
  }
  
  getAllTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: string): Task {
    const task = this.tasks.find(t => t.id === id);
    if (!task) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrada.`);
    }
    return task;
  }

  createTask(title: string, description: string): Task {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      status: 'PENDING',
    };
    this.tasks.push(newTask);
    return newTask;
  }

  updateTask(id: string, updates: Partial<Task>): Task {
    const task = this.getTaskById(id);
    Object.assign(task, updates);
    return task;
  }

  deleteTask(id: string): void {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrada.`);
    }
    this.tasks.splice(index, 1);
  }
}
