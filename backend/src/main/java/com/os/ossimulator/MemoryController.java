package com.os.ossimulator.controller;

import jakarta.validation.Valid;
import com.os.ossimulator.memory.MemoryResult;
import com.os.ossimulator.service.MemoryService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/memory")
public class MemoryController {

    private final MemoryService memoryService;

    public MemoryController(MemoryService memoryService) {
        this.memoryService = memoryService;
    }

    @PostMapping
    public MemoryResult allocateMemory(@Valid @RequestBody MemoryRequest request) {

        return memoryService.allocateMemory(
                request.getStrategy(),
                request.getBlocks(),
                request.getProcesses(),
                request.getMode(),
                request.getTotalMemory(),
                request.isCompact()
        );
    }
}