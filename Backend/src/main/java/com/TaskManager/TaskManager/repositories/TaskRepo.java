package com.TaskManager.TaskManager.repositories;

import com.TaskManager.TaskManager.dto.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TaskRepo extends JpaRepository<Task, Integer> {
    // Tu peux ajouter des méthodes personnalisées ici si besoin
}
