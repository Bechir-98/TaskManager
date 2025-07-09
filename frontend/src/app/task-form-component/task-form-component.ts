import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {TaskRepresentation} from '../Services/Representations/task-representation'
import { TaskService } from '../Services/Api/task-service'; // Correct import of service


@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form-component.html',
  styleUrls: ['./task-form-component.css']
})
export class TaskFormComponent {
constructor(private taskService: TaskService) { };
  task: string = '';
  description: string = '';
  priority: string = '';
  date: string = '';

 submitForm() {
  const newTask: TaskRepresentation = {
    task: this.task,
    description: this.description,
    priority: this.priority,
    date: this.date
  };

  this.taskService.addTask(newTask).subscribe({
    next: (response) => {
      console.log('Task added:', response);
      // Optional: show a message or update state
    },
    error: (err) => {
      console.error('Error adding task:', err);
    }
  });

  // Clear form
  this.task = '';
  this.description = '';
  this.priority = '';
  this.date = '';
}

}
