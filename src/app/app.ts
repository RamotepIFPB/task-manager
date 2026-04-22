import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskBoardComponent } from './components/task-board/task-board.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskBoardComponent, FormsModule],
  templateUrl: './app.html'
})
export class App {}