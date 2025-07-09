package com.TaskManager.TaskManager.controllers;

import com.TaskManager.TaskManager.dto.Task;
import com.TaskManager.TaskManager.repositories.TaskRepo;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "http://localhost:4200") // autorise le frontend Angular
public class TaskController {

    private final TaskRepo taskRepo;

    public TaskController(TaskRepo taskRepo) {
        this.taskRepo = taskRepo;
    }

    // GET : liste toutes les tâches ou "empty" si rien
    @GetMapping("/get")
    public ResponseEntity<?> getAllTasks() {
        List<Task> tasks = taskRepo.findAll();

        if (tasks.isEmpty()) {
            return ResponseEntity.ok("empty"); // réponse texte
        }

        return ResponseEntity.ok(tasks); // réponse JSON
    }

    // POST : ajoute une tâche
    @PostMapping("/post")
    public Task createTask(@RequestBody Task task) {
        return taskRepo.save(task);
    }
}
