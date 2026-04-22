import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Input() onEdit!: (task: Task) => void;
  @Input() onDelete!: (id: string) => void;
  @Input() onMove!: (id: string, status: Task['status']) => void;

  getLevelLabel(level: string) {
    return level === 'high' ? 'Alta' :
           level === 'medium' ? 'Média' : 'Baixa';
  }
}
