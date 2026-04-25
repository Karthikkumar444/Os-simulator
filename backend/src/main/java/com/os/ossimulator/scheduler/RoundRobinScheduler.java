package com.os.ossimulator.scheduler;

import com.os.ossimulator.model.Process;
import com.os.ossimulator.model.ProcessState;

import java.util.*;

public class RoundRobinScheduler implements Scheduler {

    private int timeQuantum;

    public RoundRobinScheduler(int timeQuantum) {
        this.timeQuantum = timeQuantum;
    }

    @Override
    public ScheduleResult schedule(List<Process> processes) {

        processes.sort(Comparator.comparingInt(Process::getArrivalTime));

        Queue<Process> readyQueue = new LinkedList<>();
        List<GanttSlot> ganttChart = new ArrayList<>();
        Map<String, Integer> waitingTimes = new HashMap<>();
        Map<String, Integer> turnaroundTimes = new HashMap<>();

        int currentTime = 0;
        int completed = 0;
        int index = 0;
        int n = processes.size();

        int totalWaitingTime = 0;
        int totalTurnaroundTime = 0;

        while (completed < n) {

            // Add newly arrived processes
            while (index < n && processes.get(index).getArrivalTime() <= currentTime) {
                Process p = processes.get(index);
                p.setState(ProcessState.READY);
                readyQueue.add(p);
                index++;
            }

            if (readyQueue.isEmpty()) {
                currentTime++;
                continue;
            }

            Process currentProcess = readyQueue.poll();
            currentProcess.setState(ProcessState.RUNNING);

            int executionTime = Math.min(timeQuantum, currentProcess.getRemainingTime());

            int startTime = currentTime;
            int endTime = currentTime + executionTime;

            ganttChart.add(new GanttSlot(
                    currentProcess.getProcessId(),
                    startTime,
                    endTime
            ));

            currentTime = endTime;

            currentProcess.setRemainingTime(
                    currentProcess.getRemainingTime() - executionTime
            );

            // Add processes that arrived during execution
            while (index < n && processes.get(index).getArrivalTime() <= currentTime) {
                Process p = processes.get(index);
                p.setState(ProcessState.READY);
                readyQueue.add(p);
                index++;
            }

            if (currentProcess.getRemainingTime() == 0) {

                currentProcess.setState(ProcessState.TERMINATED);

                int turnaroundTime = currentTime - currentProcess.getArrivalTime();
                int waitingTime = turnaroundTime - currentProcess.getBurstTime();

                turnaroundTimes.put(currentProcess.getProcessId(), turnaroundTime);
                waitingTimes.put(currentProcess.getProcessId(), waitingTime);

                totalTurnaroundTime += turnaroundTime;
                totalWaitingTime += waitingTime;

                completed++;

            } else {
                currentProcess.setState(ProcessState.READY);
                readyQueue.add(currentProcess);
            }
        }

        double avgWaitingTime = (double) totalWaitingTime / n;
        double avgTurnaroundTime = (double) totalTurnaroundTime / n;

        return new ScheduleResult(
                ganttChart,
                waitingTimes,
                turnaroundTimes,
                avgWaitingTime,
                avgTurnaroundTime
        );
    }
}