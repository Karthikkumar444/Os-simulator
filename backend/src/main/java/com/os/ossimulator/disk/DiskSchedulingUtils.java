package com.os.ossimulator.disk;

import java.util.ArrayList;
import java.util.List;

public final class DiskSchedulingUtils {

    private DiskSchedulingUtils() {
    }

    public static DiskResult buildResult(int initialHeadPosition, List<Integer> seekSequence) {
        int totalMovement = 0;
        int currentPosition = initialHeadPosition;
        List<DiskMovementStep> steps = new ArrayList<>();

        for (int request : seekSequence) {
            int distance = Math.abs(currentPosition - request);
            totalMovement += distance;
            steps.add(new DiskMovementStep(currentPosition, request, distance, totalMovement));
            currentPosition = request;
        }

        return new DiskResult(seekSequence, totalMovement, steps);
    }
}
