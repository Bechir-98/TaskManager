import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { TaskRepresentation } from '../Representations/task-representation';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
   private tasksSubject = new BehaviorSubject<TaskRepresentation[]>([]);
  tasks$ = this.tasksSubject.asObservable();
  Url: string = 'http://localhost:8080/api/tasks';

  constructor(private http: HttpClient) {
      this.loadInitialTasks()
  }

   private loadInitialTasks() {
    this.http.get<TaskRepresentation[]>(this.Url).subscribe(tasks => {
      this.tasksSubject.next(tasks);
    });
  }


   addTask(task: TaskRepresentation): Observable<TaskRepresentation> {
    return this.http.post<TaskRepresentation>(this.Url, task).pipe(
      tap((newTask) => {
        const current = this.tasksSubject.value;
        this.tasksSubject.next([...current, newTask]); // Add to stream
      })
    );
  }

   getTasks(): Observable<TaskRepresentation[]> {
    return this.tasks$;
  }
}
