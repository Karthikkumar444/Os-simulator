package com.os.ossimulator.controller;

import com.os.ossimulator.memory.MemoryBlock;
import com.os.ossimulator.model.Process;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public class MemoryRequest {

    @NotNull(message = "strategy is required")
    private String strategy;
    @NotNull(message = "mode is required")
    private String mode = "FIXED";
    @NotEmpty(message = "blocks must not be empty")
    private List<@Valid MemoryBlock> blocks;
    @NotEmpty(message = "processes must not be empty")
    private List<@Valid Process> processes;
    @Min(value = 1, message = "totalMemory must be >= 1")
    private int totalMemory = 1024;
    private boolean compact;

    public String getStrategy() {
        return strategy;
    }

    public void setStrategy(String strategy) {
        this.strategy = strategy;
    }

    public List<MemoryBlock> getBlocks() {
        return blocks;
    }

    public void setBlocks(List<MemoryBlock> blocks) {
        this.blocks = blocks;
    }

    public List<Process> getProcesses() {
        return processes;
    }

    public void setProcesses(List<Process> processes) {
        this.processes = processes;
    }

    public String getMode() {
        return mode;
    }

    public void setMode(String mode) {
        this.mode = mode;
    }

    public int getTotalMemory() {
        return totalMemory;
    }

    public void setTotalMemory(int totalMemory) {
        this.totalMemory = totalMemory;
    }

    public boolean isCompact() {
        return compact;
    }

    public void setCompact(boolean compact) {
        this.compact = compact;
    }
}