package com.os.ossimulator.controller;

import jakarta.validation.Valid;
import com.os.ossimulator.disk.DiskResult;
import com.os.ossimulator.service.DiskService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/disk")
public class DiskController {

    private final DiskService diskService;

    public DiskController(DiskService diskService) {
        this.diskService = diskService;
    }

    @PostMapping
    public DiskResult runDiskScheduling(@Valid @RequestBody DiskRequest request) {

        return diskService.runDiskScheduling(
                request.getAlgorithm(),
                request.getInitialHead(),
                request.getRequests(),
                request.getDiskSize(),
                request.getDirection()
        );
    }
}