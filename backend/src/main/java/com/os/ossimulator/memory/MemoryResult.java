package com.os.ossimulator.memory;

import java.util.Map;
import java.util.List;

public class MemoryResult {

    private Map<String, Integer> allocationMap; // ProcessId -> BlockId
    private int totalInternalFragmentation;
    private int totalExternalFragmentation;
    private int largestFreeBlock;
    private int totalFreeMemory;
    private String mode;
    private List<String> unallocatedProcesses;

    public MemoryResult(Map<String, Integer> allocationMap,
                        int totalInternalFragmentation,
                        int totalExternalFragmentation,
                        int largestFreeBlock,
                        int totalFreeMemory,
                        String mode,
                        List<String> unallocatedProcesses) {

        this.allocationMap = allocationMap;
        this.totalInternalFragmentation = totalInternalFragmentation;
        this.totalExternalFragmentation = totalExternalFragmentation;
        this.largestFreeBlock = largestFreeBlock;
        this.totalFreeMemory = totalFreeMemory;
        this.mode = mode;
        this.unallocatedProcesses = unallocatedProcesses;
    }

    public Map<String, Integer> getAllocationMap() {
        return allocationMap;
    }

    public int getTotalInternalFragmentation() {
        return totalInternalFragmentation;
    }

    public int getTotalExternalFragmentation() {
        return totalExternalFragmentation;
    }

    public int getLargestFreeBlock() {
        return largestFreeBlock;
    }

    public int getTotalFreeMemory() {
        return totalFreeMemory;
    }

    public String getMode() {
        return mode;
    }

    public List<String> getUnallocatedProcesses() {
        return unallocatedProcesses;
    }
}