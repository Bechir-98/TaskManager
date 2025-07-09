import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../Services/Api/task-service';
import { TaskRepresentation } from '../Services/Representations/task-representation';

@Component({
  selector: 'app-task-list-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list-component.html',
  styleUrls: ['./task-list-component.css']
})
export class TaskListComponent implements OnInit {

  tasks: TaskRepresentation[] = []; // ✅ must be an array

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
    });
  }
}
