package com.TaskManager.TaskManager.dto;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;

import jakarta.persistence.Id;

@Entity
public class Task {

    @Id
    @GeneratedValue()
    private Integer id;
    
    private String task;
    private String description;
    private String priority;
    private String date;

    public Task() {
        // Constructeur vide requis par JPA
    }

    public Task(String task, String description, String priority, String date) {
        this.task = task;
        this.description = description;
        this.priority = priority;
        this.date = date;
    }

    // Getters and Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getTask() {
        return task;
    }

    public void setTask(String task) {
        this.task = task;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }
}
