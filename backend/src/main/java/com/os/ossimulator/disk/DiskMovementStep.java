package com.os.ossimulator.disk;

public class DiskMovementStep {
    private int from;
    private int to;
    private int distance;
    private int cumulativeDistance;

    public DiskMovementStep(int from, int to, int distance, int cumulativeDistance) {
        this.from = from;
        this.to = to;
        this.distance = distance;
        this.cumulativeDistance = cumulativeDistance;
    }

    public int getFrom() {
        return from;
    }

    public int getTo() {
        return to;
    }

    public int getDistance() {
        return distance;
    }

    public int getCumulativeDistance() {
        return cumulativeDistance;
    }
}
