package com.os.ossimulator.service;

import com.os.ossimulator.memory.*;
import com.os.ossimulator.model.Process;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class MemoryService {
    private static final Logger logger = LoggerFactory.getLogger(MemoryService.class);

    public MemoryResult allocateMemory(String strategy,
                                       List<MemoryBlock> blocks,
                                       List<Process> processes,
                                       String mode,
                                       int totalMemory,
                                       boolean compact) {
        long startTime = System.currentTimeMillis();
        logger.info("Running memory allocation strategy={} mode={} processCount={}", strategy, mode, processes.size());

        if ("DYNAMIC".equalsIgnoreCase(mode)) {
            MemoryResult result = new DynamicPartitionAllocator()
                    .allocate(processes, totalMemory, strategy, compact);
            logger.info("Memory allocation completed in {} ms", System.currentTimeMillis() - startTime);
            return result;
        }

        MemoryAllocator allocator;

        switch (strategy) {

            case "FIRST_FIT":
                allocator = new FirstFitAllocator();
                break;

            case "BEST_FIT":
                allocator = new BestFitAllocator();
                break;

            case "WORST_FIT":
                allocator = new WorstFitAllocator();
                break;

            default:
                throw new IllegalArgumentException("Invalid strategy");
        }

        List<MemoryBlock> isolatedBlocks = new ArrayList<>();
        for (MemoryBlock block : blocks) {
            isolatedBlocks.add(new MemoryBlock(block.getBlockId(), block.getSize()));
        }

        MemoryResult result = allocator.allocate(isolatedBlocks, processes);
        logger.info("Memory allocation completed in {} ms", System.currentTimeMillis() - startTime);
        return result;
    }
}