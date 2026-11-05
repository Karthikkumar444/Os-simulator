package com.os.ossimulator.model;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public class Process {

    @NotBlank(message = "processId is required")
    private String processId;
    @Min(value = 0, message = "arrivalTime must be >= 0")
    private int arrivalTime;
    @Min(value = 1, message = "burstTime must be >= 1")
    private int burstTime;
    private int remainingTime;
    @Min(value = 1, message = "priority must be >= 1")
    private int priority;
    @Min(value = 1, message = "memoryRequired must be >= 1")
    private int memoryRequired;
    private ProcessState state;

    // ✅ Default constructor (IMPORTANT)
    public Process() {
    }

    public Process(String processId, int arrivalTime, int burstTime,
                   int priority, int memoryRequired) {
        this.processId = processId;
        this.arrivalTime = arrivalTime;
        this.burstTime = burstTime;
        this.remainingTime = burstTime;
        this.priority = priority;
        this.memoryRequired = memoryRequired;
        this.state = ProcessState.NEW;
    }

    // Getters
    public String getProcessId() { return processId; }
    public int getArrivalTime() { return arrivalTime; }
    public int getBurstTime() { return burstTime; }
    public int getRemainingTime() { return remainingTime; }
    public int getPriority() { return priority; }
    public int getMemoryRequired() { return memoryRequired; }
    public ProcessState getState() { return state; }

    // Setters
    public void setProcessId(String processId) {
        this.processId = processId;
    }

    public void setArrivalTime(int arrivalTime) {
        this.arrivalTime = arrivalTime;
    }

    public void setBurstTime(int burstTime) {
        this.burstTime = burstTime;
        this.remainingTime = burstTime;
    }

    public void setPriority(int priority) {
        this.priority = priority;
    }

    public void setMemoryRequired(int memoryRequired) {
        this.memoryRequired = memoryRequired;
    }

    public void setRemainingTime(int remainingTime) {
        this.remainingTime = remainingTime;
    }

    public void setState(ProcessState state) {
        this.state = state;
    }
}