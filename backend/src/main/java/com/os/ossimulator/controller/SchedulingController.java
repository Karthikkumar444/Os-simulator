package com.os.ossimulator.controller;

import jakarta.validation.Valid;
import com.os.ossimulator.scheduler.ScheduleResult;
import com.os.ossimulator.service.SchedulingService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/scheduling")
public class SchedulingController {

    private final SchedulingService schedulingService;

    public SchedulingController(SchedulingService schedulingService) {
        this.schedulingService = schedulingService;
    }

    @PostMapping
    public ScheduleResult runScheduling(@Valid @RequestBody SchedulingRequest request) {

        return schedulingService.runScheduling(
                request.getAlgorithm(),
                request.getProcesses(),
                request.getTimeQuantum(),
                request.getContextSwitchOverhead()
        );
    }
}