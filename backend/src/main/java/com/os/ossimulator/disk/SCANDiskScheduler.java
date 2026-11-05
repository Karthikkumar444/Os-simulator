package com.os.ossimulator.disk;

import java.util.*;

public class SCANDiskScheduler implements DiskScheduler {

    @Override
    public DiskResult schedule(int initialHeadPosition, List<Integer> requests, int diskSize, DiskDirection direction) {

        List<Integer> seekSequence = new ArrayList<>();
        int currentPosition = initialHeadPosition;

        List<Integer> left = new ArrayList<>();
        List<Integer> right = new ArrayList<>();

        for (int request : requests) {
            if (request < currentPosition)
                left.add(request);
            else
                right.add(request);
        }

        Collections.sort(left);
        Collections.sort(right);

        if (direction == DiskDirection.RIGHT) {
            for (int request : right) {
                currentPosition = request;
                seekSequence.add(request);
            }

            if (currentPosition != diskSize - 1) {
                currentPosition = diskSize - 1;
                seekSequence.add(currentPosition);
            }

            Collections.reverse(left);
            for (int request : left) {
                currentPosition = request;
                seekSequence.add(request);
            }

        } else {
            Collections.reverse(left);
            for (int request : left) {
                currentPosition = request;
                seekSequence.add(request);
            }

            if (currentPosition != 0) {
                currentPosition = 0;
                seekSequence.add(currentPosition);
            }

            for (int request : right) {
                currentPosition = request;
                seekSequence.add(request);
            }
        }

        return DiskSchedulingUtils.buildResult(initialHeadPosition, seekSequence);
    }
}