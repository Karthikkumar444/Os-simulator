package com.os.ossimulator.disk;

import java.util.*;

public class FCFSDiskScheduler implements DiskScheduler {

    @Override
    public DiskResult schedule(int initialHeadPosition, List<Integer> requests, int diskSize, DiskDirection direction) {
        List<Integer> seekSequence = new ArrayList<>(requests);
        return DiskSchedulingUtils.buildResult(initialHeadPosition, seekSequence);
    }
}