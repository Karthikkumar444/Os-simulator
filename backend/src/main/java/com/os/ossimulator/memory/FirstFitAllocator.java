package com.os.ossimulator.memory;

import com.os.ossimulator.model.Process;
import java.util.*;

public class FirstFitAllocator implements MemoryAllocator {

    @Override
    public MemoryResult allocate(List<MemoryBlock> blocks, List<Process> processes) {

        Map<String, Integer> allocationMap = new HashMap<>();
        List<String> unallocated = new ArrayList<>();
        int totalFragmentation = 0;

        for (Process process : processes) {

            boolean allocated = false;

            for (MemoryBlock block : blocks) {

                if (!block.isAllocated() &&
                        block.getSize() >= process.getMemoryRequired()) {

                    block.allocate(process.getProcessId());
                    allocationMap.put(process.getProcessId(), block.getBlockId());

                    totalFragmentation +=
                            (block.getSize() - process.getMemoryRequired());

                    allocated = true;
                    break;
                }
            }

            if (!allocated) {
                unallocated.add(process.getProcessId());
            }
        }

        int totalFree = blocks.stream().filter(block -> !block.isAllocated()).mapToInt(MemoryBlock::getSize).sum();
        int largestFree = blocks.stream().filter(block -> !block.isAllocated()).mapToInt(MemoryBlock::getSize).max().orElse(0);
        return new MemoryResult(allocationMap, totalFragmentation, totalFree, largestFree, totalFree, "FIXED", unallocated);
    }
}