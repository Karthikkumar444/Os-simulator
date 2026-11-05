package com.os.ossimulator.service;

import com.os.ossimulator.disk.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DiskService {
    private static final Logger logger = LoggerFactory.getLogger(DiskService.class);

    public DiskResult runDiskScheduling(String algorithm,
                                        int initialHead,
                                        List<Integer> requests,
                                        int diskSize,
                                        String directionValue) {
        long startTime = System.currentTimeMillis();
        logger.info("Running disk scheduling algorithm={} requests={}", algorithm, requests.size());
        if (initialHead >= diskSize) {
            throw new IllegalArgumentException("initialHead must be less than diskSize");
        }
        DiskDirection direction;
        try {
            direction = DiskDirection.valueOf(directionValue.toUpperCase());
        } catch (Exception ex) {
            throw new IllegalArgumentException("direction must be LEFT or RIGHT");
        }
        for (Integer request : requests) {
            if (request < 0 || request >= diskSize) {
                throw new IllegalArgumentException("All requests must be within disk size");
            }
        }

        DiskScheduler scheduler;

        switch (algorithm) {

            case "FCFS":
                scheduler = new FCFSDiskScheduler();
                break;

            case "SSTF":
                scheduler = new SSTFDiskScheduler();
                break;

            case "SCAN":
                scheduler = new SCANDiskScheduler();
                break;

            case "LOOK":
                scheduler = new LOOKDiskScheduler();
                break;

            case "C_LOOK":
                scheduler = new CLOOKDiskScheduler();
                break;

            default:
                throw new IllegalArgumentException("Invalid disk algorithm");
        }

        DiskResult result = scheduler.schedule(initialHead, requests, diskSize, direction);
        logger.info("Disk scheduling completed in {} ms", System.currentTimeMillis() - startTime);
        return result;
    }
}