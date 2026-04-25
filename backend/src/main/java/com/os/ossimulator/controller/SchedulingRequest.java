package com.os.ossimulator.controller;

import com.os.ossimulator.model.Process;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public class SchedulingRequest {

    @NotNull(message = "algorithm is required")
    private String algorithm;
    @NotEmpty(message = "processes must not be empty")
    private List<@Valid Process> processes;
    @Min(value = 1, message = "timeQuantum must be >= 1")
    private int timeQuantum = 2;
    @Min(value = 0, message = "contextSwitchOverhead must be >= 0")
    private int contextSwitchOverhead = 1;

    public String getAlgorithm() {
        return algorithm;
    }

    public void setAlgorithm(String algorithm) {
        this.algorithm = algorithm;
    }

    public List<Process> getProcesses() {
        return processes;
    }

    public void setProcesses(List<Process> processes) {
        this.processes = processes;
    }

    public int getTimeQuantum() {
        return timeQuantum;
    }

    public void setTimeQuantum(int timeQuantum) {
        this.timeQuantum = timeQuantum;
    }

    public int getContextSwitchOverhead() {
        return contextSwitchOverhead;
    }

    public void setContextSwitchOverhead(int contextSwitchOverhead) {
        this.contextSwitchOverhead = contextSwitchOverhead;
    }
}