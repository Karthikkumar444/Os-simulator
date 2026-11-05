package com.os.ossimulator.memory;

import com.os.ossimulator.model.Process;
import java.util.*;

public class WorstFitAllocator implements MemoryAllocator {

    @Override
    public MemoryResult allocate(List<MemoryBlock> blocks, List<Process> processes) {

        Map<String, Integer> allocationMap = new HashMap<>();
        List<String> unallocated = new ArrayList<>();
        int totalFragmentation = 0;

        for (Process process : processes) {

            MemoryBlock worstBlock = null;
            int maxDifference = -1;

            for (MemoryBlock block : blocks) {

                if (!block.isAllocated() &&
                        block.getSize() >= process.getMemoryRequired()) {

                    int difference = block.getSize() - process.getMemoryRequired();

                    if (difference > maxDifference) {
                        maxDifference = difference;
                        worstBlock = block;
                    }
                }
            }

            if (worstBlock != null) {

                worstBlock.allocate(process.getProcessId());
                allocationMap.put(process.getProcessId(), worstBlock.getBlockId());
                totalFragmentation += maxDifference;

            } else {
                unallocated.add(process.getProcessId());
            }
        }

        int totalFree = blocks.stream().filter(block -> !block.isAllocated()).mapToInt(MemoryBlock::getSize).sum();
        int largestFree = blocks.stream().filter(block -> !block.isAllocated()).mapToInt(MemoryBlock::getSize).max().orElse(0);
        return new MemoryResult(allocationMap, totalFragmentation, totalFree, largestFree, totalFree, "FIXED", unallocated);
    }
}