package com.os.ossimulator.service;

import com.os.ossimulator.disk.DiskResult;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class DiskServiceTest {

    private final DiskService diskService = new DiskService();

    @Test
    void shouldReturnMovementStepsForFcfs() {
        DiskResult result = diskService.runDiskScheduling("FCFS", 50, List.of(40, 60, 55), 200, "RIGHT");
        assertEquals(3, result.getSeekSequence().size());
        assertEquals(3, result.getMovementSteps().size());
        assertTrue(result.getTotalHeadMovement() > 0);
    }

    @Test
    void shouldHandleLookAlgorithm() {
        DiskResult result = diskService.runDiskScheduling("LOOK", 53, List.of(98, 37, 14), 200, "LEFT");
        assertFalse(result.getSeekSequence().isEmpty());
    }

    @Test
    void shouldHandleCLookAlgorithm() {
        DiskResult result = diskService.runDiskScheduling("C_LOOK", 53, List.of(98, 37, 14), 200, "RIGHT");
        assertFalse(result.getSeekSequence().isEmpty());
    }

    @Test
    void shouldRejectRequestsOutsideDiskSize() {
        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> diskService.runDiskScheduling("FCFS", 53, List.of(210), 200, "RIGHT")
        );
        assertTrue(ex.getMessage().contains("within disk size"));
    }
}
