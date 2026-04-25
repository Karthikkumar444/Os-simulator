package com.os.ossimulator.disk;

import java.util.List;

public interface DiskScheduler {
    DiskResult schedule(int initialHeadPosition, List<Integer> requests, int diskSize, DiskDirection direction);
}