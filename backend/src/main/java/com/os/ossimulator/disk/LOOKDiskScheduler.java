package com.os.ossimulator.disk;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class LOOKDiskScheduler implements DiskScheduler {
    @Override
    public DiskResult schedule(int initialHeadPosition, List<Integer> requests, int diskSize, DiskDirection direction) {
        List<Integer> seekSequence = new ArrayList<>();
        List<Integer> left = new ArrayList<>();
        List<Integer> right = new ArrayList<>();

        for (int request : requests) {
            if (request < initialHeadPosition) {
                left.add(request);
            } else {
                right.add(request);
            }
        }

        Collections.sort(left);
        Collections.sort(right);

        if (direction == DiskDirection.RIGHT) {
            seekSequence.addAll(right);
            Collections.reverse(left);
            seekSequence.addAll(left);
        } else {
            Collections.reverse(left);
            seekSequence.addAll(left);
            seekSequence.addAll(right);
        }

        return DiskSchedulingUtils.buildResult(initialHeadPosition, seekSequence);
    }
}
