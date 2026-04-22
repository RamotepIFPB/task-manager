import { Component, OnInit } from '@angular/core';
import { signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';
import { TaskColumnComponent } from '../task-column/task-column';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskColumnComponent],
  templateUrl: './task-board.component.html'
})
export class TaskBoardComponent implements OnInit {

  tasks = signal<Task[]>([]);
  showModal = false;

  form: any = {
    title: '',
    due: '',
    level: 'low',
    desc: ''
  };

  editingId: string | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.load();
  }

  // ✅ CORRIGIDO
  load() {
    this.tasks.set(this.taskService.loadTasks());
  }

  // ✅ CORRIGIDO
  getTasks(status: string) {
    return this.tasks().filter(t => t.status === status);
  }

  getLevelLabel(level: string) {
    return level === 'high' ? 'Alta' :
           level === 'medium' ? 'Média' : 'Baixa';
  }

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.form = { title: '', due: '', level: 'low', desc: '' };
    this.editingId = null;
  }

  saveTask() {
    if (!this.form.title || !this.form.due) return;

    if (this.editingId) {

      // ✅ CORRIGIDO
      const original = this.tasks().find(t => t.id === this.editingId);
      if (!original) return;

      this.taskService.updateTask({
        ...original,
        ...this.form
      });

    } else {
      this.taskService.addTask({
        ...this.form,
        id: Date.now().toString(),
        status: 'todo'
      });
    }

    this.load();
    this.closeModal();
  }

  deleteTask(id: string) {
    this.taskService.deleteTask(id);
    this.load();
  }

  moveTask(id: string, status: Task['status']) {
    this.taskService.moveTask(id, status);
    this.load();
  }

  editTask(task: Task) {
    this.form = { ...task };
    this.editingId = task.id;
    this.openModal();
  }
}