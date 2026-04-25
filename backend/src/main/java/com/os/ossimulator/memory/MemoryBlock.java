package com.os.ossimulator.memory;

import jakarta.validation.constraints.Min;

public class MemoryBlock {

    @Min(value = 1, message = "blockId must be >= 1")
    private int blockId;
    @Min(value = 1, message = "size must be >= 1")
    private int size;
    private boolean allocated;
    private String allocatedProcessId;

    public MemoryBlock() {

    }

    public MemoryBlock(int blockId, int size) {
        this.blockId = blockId;
        this.size = size;
        this.allocated = false;
        this.allocatedProcessId = null;
    }

    public int getBlockId() { return blockId; }
    public int getSize() { return size; }
    public boolean isAllocated() { return allocated; }
    public String getAllocatedProcessId() { return allocatedProcessId; }

    public void setBlockId(int blockId) {
        this.blockId = blockId;
    }

    public void setSize(int size) {
        this.size = size;
    }

    public void setAllocated(boolean allocated) {
        this.allocated = allocated;
    }

    public void setAllocatedProcessId(String allocatedProcessId) {
        this.allocatedProcessId = allocatedProcessId;
    }

    public void allocate(String processId) {
        this.allocated = true;
        this.allocatedProcessId = processId;
    }

    public void deallocate() {
        this.allocated = false;
        this.allocatedProcessId = null;
    }
}