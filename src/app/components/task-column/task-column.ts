import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task';
import { TaskCardComponent } from '../task-card/task-card';


@Component({
  selector: 'app-task-column',
  standalone: true,
  imports: [CommonModule, TaskCardComponent],
  templateUrl: './task-column.html',
  styleUrl: './task-column.css',
})
export class TaskColumnComponent {
  @Input() title!: string;
  @Input() tasks: Task[] = [];

  @Input() onEdit!: (task: Task) => void;
  @Input() onDelete!: (id: string) => void;
  @Input() onMove!: (id: string, status: Task['status']) => void;
}
