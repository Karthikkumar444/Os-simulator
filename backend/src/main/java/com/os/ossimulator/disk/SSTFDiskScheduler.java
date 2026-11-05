package com.os.ossimulator.disk;

import java.util.*;

public class SSTFDiskScheduler implements DiskScheduler {

    @Override
    public DiskResult schedule(int initialHeadPosition, List<Integer> requests, int diskSize, DiskDirection direction) {

        List<Integer> pendingRequests = new ArrayList<>(requests);
        List<Integer> seekSequence = new ArrayList<>();

        int currentPosition = initialHeadPosition;

        while (!pendingRequests.isEmpty()) {

            int closestRequest = -1;
            int minDistance = Integer.MAX_VALUE;

            for (int request : pendingRequests) {

                int distance = Math.abs(currentPosition - request);

                if (distance < minDistance) {
                    minDistance = distance;
                    closestRequest = request;
                }
            }

            currentPosition = closestRequest;
            seekSequence.add(closestRequest);

            pendingRequests.remove(Integer.valueOf(closestRequest));
        }

        return DiskSchedulingUtils.buildResult(initialHeadPosition, seekSequence);
    }
}