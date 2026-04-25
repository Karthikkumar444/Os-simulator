package com.os.ossimulator.memory;

import com.os.ossimulator.model.Process;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class DynamicPartitionAllocator {

    private static class Segment {
        int start;
        int size;
        boolean allocated;
        String processId;
        int blockId;
    }

    public MemoryResult allocate(List<Process> processes, int totalMemory, String strategy, boolean compact) {
        List<Segment> segments = new ArrayList<>();
        Segment initial = new Segment();
        initial.start = 0;
        initial.size = totalMemory;
        initial.allocated = false;
        initial.blockId = 1;
        segments.add(initial);

        int nextBlockId = 2;
        int internalFragmentation = 0;
        Map<String, Integer> allocationMap = new HashMap<>();
        List<String> unallocated = new ArrayList<>();

        for (Process process : processes) {
            Segment chosen = pickSegment(segments, process.getMemoryRequired(), strategy);
            if (chosen == null && compact) {
                compactSegments(segments, totalMemory);
                chosen = pickSegment(segments, process.getMemoryRequired(), strategy);
            }

            if (chosen == null) {
                unallocated.add(process.getProcessId());
                continue;
            }

            if (chosen.size > process.getMemoryRequired()) {
                Segment remainder = new Segment();
                remainder.start = chosen.start + process.getMemoryRequired();
                remainder.size = chosen.size - process.getMemoryRequired();
                remainder.allocated = false;
                remainder.blockId = nextBlockId++;
                segments.add(remainder);
            }

            chosen.size = process.getMemoryRequired();
            chosen.allocated = true;
            chosen.processId = process.getProcessId();
            allocationMap.put(process.getProcessId(), chosen.blockId);
        }

        coalesce(segments);
        int totalFree = segments.stream().filter(segment -> !segment.allocated).mapToInt(segment -> segment.size).sum();
        int largestFree = segments.stream().filter(segment -> !segment.allocated).mapToInt(segment -> segment.size).max().orElse(0);
        int external = Math.max(0, totalFree - largestFree);

        return new MemoryResult(
                allocationMap,
                internalFragmentation,
                external,
                largestFree,
                totalFree,
                "DYNAMIC",
                unallocated
        );
    }

    private Segment pickSegment(List<Segment> segments, int required, String strategy) {
        List<Segment> candidates = segments.stream()
                .filter(segment -> !segment.allocated && segment.size >= required)
                .toList();
        if (candidates.isEmpty()) {
            return null;
        }
        return switch (strategy) {
            case "BEST_FIT" -> candidates.stream().min(Comparator.comparingInt(segment -> segment.size - required)).orElse(null);
            case "WORST_FIT" -> candidates.stream().max(Comparator.comparingInt(segment -> segment.size - required)).orElse(null);
            default -> candidates.get(0);
        };
    }

    private void compactSegments(List<Segment> segments, int totalMemory) {
        int currentStart = 0;
        List<Segment> allocatedSegments = segments.stream()
                .filter(segment -> segment.allocated)
                .sorted(Comparator.comparingInt(segment -> segment.start))
                .toList();
        for (Segment segment : allocatedSegments) {
            segment.start = currentStart;
            currentStart += segment.size;
        }

        segments.removeIf(segment -> !segment.allocated);
        Segment free = new Segment();
        free.start = currentStart;
        free.size = Math.max(0, totalMemory - currentStart);
        free.allocated = false;
        free.blockId = 9999;
        segments.add(free);
    }

    private void coalesce(List<Segment> segments) {
        segments.sort(Comparator.comparingInt(segment -> segment.start));
        for (int i = 0; i < segments.size() - 1; ) {
            Segment current = segments.get(i);
            Segment next = segments.get(i + 1);
            if (!current.allocated && !next.allocated && current.start + current.size == next.start) {
                current.size += next.size;
                segments.remove(i + 1);
            } else {
                i++;
            }
        }
    }
}
