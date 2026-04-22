import { Injectable } from '@angular/core';
import { Task } from '../models/task';

const STORAGE_KEY = 'app_task_manager_tasks_v1';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  }

  loadTasks(): Task[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return this.seedTasks();
    return JSON.parse(raw);
  }

  saveTasks(tasks: Task[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  addTask(task: Task) {
    const tasks = this.loadTasks();
    tasks.push(task);
    this.saveTasks(tasks);
  }

  updateTask(updated: Task) {
    const tasks = this.loadTasks().map(t =>
      t.id === updated.id ? updated : t
    );
    this.saveTasks(tasks);
  }

  deleteTask(id: string) {
    const tasks = this.loadTasks().filter(t => t.id !== id);
    this.saveTasks(tasks);
  }

  moveTask(id: string, status: Task['status']) {
    const tasks = this.loadTasks();
    const t = tasks.find(t => t.id === id);
    if (t) t.status = status;
    this.saveTasks(tasks);
  }

  seedTasks(): Task[] {
    const tasks: Task[] = [
      {
        id: this.uid(),
        title: 'Ler capítulo 3 de Algoritmos',
        due: this.addDays(2),
        level: 'high',
        desc: 'Priorizar exercícios 3.1-3.5',
        status: 'todo'
      }
    ];
    this.saveTasks(tasks);
    return tasks;
  }

  private addDays(n: number) {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0,10);
  }
}