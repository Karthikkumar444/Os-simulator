package com.os.ossimulator.memory;

import com.os.ossimulator.model.Process;
import java.util.*;

public class BestFitAllocator implements MemoryAllocator {

    @Override
    public MemoryResult allocate(List<MemoryBlock> blocks, List<Process> processes) {

        Map<String, Integer> allocationMap = new HashMap<>();
        List<String> unallocated = new ArrayList<>();
        int totalFragmentation = 0;

        for (Process process : processes) {

            MemoryBlock bestBlock = null;
            int minDifference = Integer.MAX_VALUE;

            for (MemoryBlock block : blocks) {

                if (!block.isAllocated() &&
                        block.getSize() >= process.getMemoryRequired()) {

                    int difference = block.getSize() - process.getMemoryRequired();

                    if (difference < minDifference) {
                        minDifference = difference;
                        bestBlock = block;
                    }
                }
            }

            if (bestBlock != null) {

                bestBlock.allocate(process.getProcessId());
                allocationMap.put(process.getProcessId(), bestBlock.getBlockId());
                totalFragmentation += minDifference;

            } else {
                unallocated.add(process.getProcessId());
            }
        }

        int totalFree = blocks.stream().filter(block -> !block.isAllocated()).mapToInt(MemoryBlock::getSize).sum();
        int largestFree = blocks.stream().filter(block -> !block.isAllocated()).mapToInt(MemoryBlock::getSize).max().orElse(0);
        return new MemoryResult(allocationMap, totalFragmentation, totalFree, largestFree, totalFree, "FIXED", unallocated);
    }
}