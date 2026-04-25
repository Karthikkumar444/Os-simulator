package com.os.ossimulator.service;

import com.os.ossimulator.model.Process;
import com.os.ossimulator.scheduler.ScheduleResult;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class SchedulingServiceTest {

    private final SchedulingService schedulingService = new SchedulingService();

    @Test
    void shouldCalculateCpuUtilizationAndThroughput() {
        List<Process> processes = List.of(
                new Process("P1", 0, 2, 1, 128),
                new Process("P2", 0, 2, 2, 256)
        );

        ScheduleResult result = schedulingService.runScheduling("FCFS", processes, 2, 1);

        assertEquals(80.0, result.getCpuUtilization(), 0.01);
        assertEquals(0.4, result.getThroughput(), 0.01);
        assertEquals(1, result.getContextSwitchCount());
        assertEquals(5, result.getTotalTime());
        assertEquals(5, result.getTotalExecutionTime());
        assertNotNull(result.getTimeComplexity());
    }

    @Test
    void shouldInsertContextSwitchSlotsInGanttChart() {
        List<Process> processes = List.of(
                new Process("P1", 0, 1, 1, 128),
                new Process("P2", 0, 1, 2, 128)
        );

        ScheduleResult result = schedulingService.runScheduling("FCFS", processes, 2, 1);

        assertTrue(result.getGanttChart().stream().anyMatch(slot -> "CS".equals(slot.getProcessId())));
    }

    @Test
    void shouldRejectRoundRobinWithNonPositiveQuantum() {
        List<Process> processes = List.of(new Process("P1", 0, 3, 1, 128));

        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> schedulingService.runScheduling("RR", processes, 0, 1)
        );

        assertTrue(ex.getMessage().contains("timeQuantum"));
    }

    @Test
    void shouldRejectEmptyProcessList() {
        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> schedulingService.runScheduling("FCFS", List.of(), 2, 1)
        );
        assertTrue(ex.getMessage().contains("Processes"));
    }

    @Test
    void shouldRejectInvalidAlgorithm() {
        List<Process> processes = List.of(new Process("P1", 0, 1, 1, 128));

        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> schedulingService.runScheduling("INVALID", processes, 2, 1)
        );
        assertTrue(ex.getMessage().contains("Invalid algorithm"));
    }
}
