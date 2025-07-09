

import com.TaskManager.TaskManager.dto.Task;
import com.TaskManager.TaskManager.repositories.TaskRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
public class TaskController {

    private final TaskRepo taskRepo;

   
    public TaskController(TaskRepo taskRepo) {
        this.taskRepo = taskRepo;
    }

    @GetMapping
    public List<Task> getTasks() {
        return taskRepo.findAll();
    }

    @PostMapping
    public Task postTask(@RequestBody Task task) {
        return taskRepo.save(task);
    }
}
