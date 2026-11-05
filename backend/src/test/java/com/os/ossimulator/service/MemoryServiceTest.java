package com.os.ossimulator.service;

import com.os.ossimulator.memory.MemoryBlock;
import com.os.ossimulator.memory.MemoryResult;
import com.os.ossimulator.model.Process;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class MemoryServiceTest {

    private final MemoryService memoryService = new MemoryService();

    @Test
    void shouldAllocateUsingFixedPartitionMode() {
        List<MemoryBlock> blocks = List.of(
                new MemoryBlock(1, 100),
                new MemoryBlock(2, 300)
        );
        List<Process> processes = List.of(
                new Process("P1", 0, 2, 1, 90),
                new Process("P2", 0, 2, 1, 200)
        );

        MemoryResult result = memoryService.allocateMemory("FIRST_FIT", blocks, processes, "FIXED", 1024, false);
        assertEquals(2, result.getAllocationMap().size());
        assertEquals("FIXED", result.getMode());
    }

    @Test
    void shouldAllocateUsingDynamicPartitionMode() {
        List<Process> processes = List.of(
                new Process("P1", 0, 2, 1, 200),
                new Process("P2", 0, 2, 1, 300)
        );

        MemoryResult result = memoryService.allocateMemory("FIRST_FIT", List.of(new MemoryBlock(1, 512)), processes, "DYNAMIC", 700, false);
        assertEquals("DYNAMIC", result.getMode());
        assertEquals(2, result.getAllocationMap().size());
        assertTrue(result.getLargestFreeBlock() >= 0);
    }

    @Test
    void shouldSupportCompactionForDynamicMode() {
        List<Process> processes = List.of(
                new Process("P1", 0, 2, 1, 350),
                new Process("P2", 0, 2, 1, 350),
                new Process("P3", 0, 2, 1, 200)
        );

        MemoryResult result = memoryService.allocateMemory("BEST_FIT", List.of(new MemoryBlock(1, 1024)), processes, "DYNAMIC", 900, true);
        assertTrue(result.getAllocationMap().size() >= 2);
        assertNotNull(result.getUnallocatedProcesses());
    }
}
