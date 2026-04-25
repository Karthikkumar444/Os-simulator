package com.os.ossimulator.disk;

import java.util.List;

public class DiskResult {

    private List<Integer> seekSequence;
    private int totalHeadMovement;
    private List<DiskMovementStep> movementSteps;

    public DiskResult(List<Integer> seekSequence, int totalHeadMovement, List<DiskMovementStep> movementSteps) {
        this.seekSequence = seekSequence;
        this.totalHeadMovement = totalHeadMovement;
        this.movementSteps = movementSteps;
    }

    public List<Integer> getSeekSequence() {
        return seekSequence;
    }

    public int getTotalHeadMovement() {
        return totalHeadMovement;
    }

    public List<DiskMovementStep> getMovementSteps() {
        return movementSteps;
    }
}