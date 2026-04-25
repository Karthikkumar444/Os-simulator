package com.os.ossimulator.controller;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public class DiskRequest {

    @NotNull(message = "algorithm is required")
    private String algorithm;
    @Min(value = 0, message = "initialHead must be >= 0")
    private int initialHead;
    @Min(value = 1, message = "diskSize must be >= 1")
    private int diskSize = 200;
    @NotNull(message = "direction is required")
    @Size(min = 4, max = 5, message = "direction must be LEFT or RIGHT")
    private String direction = "RIGHT";
    @NotEmpty(message = "requests must not be empty")
    private List<@Min(value = 0, message = "request must be >= 0") Integer> requests;

    public String getAlgorithm() {
        return algorithm;
    }

    public void setAlgorithm(String algorithm) {
        this.algorithm = algorithm;
    }

    public int getInitialHead() {
        return initialHead;
    }

    public void setInitialHead(int initialHead) {
        this.initialHead = initialHead;
    }

    public List<Integer> getRequests() {
        return requests;
    }

    public void setRequests(List<Integer> requests) {
        this.requests = requests;
    }

    public int getDiskSize() {
        return diskSize;
    }

    public void setDiskSize(int diskSize) {
        this.diskSize = diskSize;
    }

    public String getDirection() {
        return direction;
    }

    public void setDirection(String direction) {
        this.direction = direction;
    }
}