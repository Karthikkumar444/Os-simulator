package com.os.ossimulator.scheduler;

import java.util.List;
import java.util.Map;

public class ScheduleResult {

    private List<GanttSlot> ganttChart;
    private Map<String, Integer> waitingTimes;
    private Map<String, Integer> turnaroundTimes;
    private double averageWaitingTime;
    private double averageTurnaroundTime;
    private double cpuUtilization;
    private double throughput;
    private int contextSwitchCount;
    private int contextSwitchOverhead;
    private int totalTime;
    private int totalExecutionTime;
    private String timeComplexity;

    public ScheduleResult(List<GanttSlot> ganttChart,
                          Map<String, Integer> waitingTimes,
                          Map<String, Integer> turnaroundTimes,
                          double averageWaitingTime,
                          double averageTurnaroundTime) {

        this.ganttChart = ganttChart;
        this.waitingTimes = waitingTimes;
        this.turnaroundTimes = turnaroundTimes;
        this.averageWaitingTime = averageWaitingTime;
        this.averageTurnaroundTime = averageTurnaroundTime;
    }

    public List<GanttSlot> getGanttChart() { return ganttChart; }
    public void setGanttChart(List<GanttSlot> ganttChart) { this.ganttChart = ganttChart; }
    public Map<String, Integer> getWaitingTimes() { return waitingTimes; }
    public Map<String, Integer> getTurnaroundTimes() { return turnaroundTimes; }
    public double getAverageWaitingTime() { return averageWaitingTime; }
    public double getAverageTurnaroundTime() { return averageTurnaroundTime; }
    public double getCpuUtilization() { return cpuUtilization; }
    public void setCpuUtilization(double cpuUtilization) { this.cpuUtilization = cpuUtilization; }
    public double getThroughput() { return throughput; }
    public void setThroughput(double throughput) { this.throughput = throughput; }
    public int getContextSwitchCount() { return contextSwitchCount; }
    public void setContextSwitchCount(int contextSwitchCount) { this.contextSwitchCount = contextSwitchCount; }
    public int getContextSwitchOverhead() { return contextSwitchOverhead; }
    public void setContextSwitchOverhead(int contextSwitchOverhead) { this.contextSwitchOverhead = contextSwitchOverhead; }
    public int getTotalTime() { return totalTime; }
    public void setTotalTime(int totalTime) {
        this.totalTime = totalTime;
        this.totalExecutionTime = totalTime;
    }
    public int getTotalExecutionTime() { return totalExecutionTime; }
    public void setTotalExecutionTime(int totalExecutionTime) {
        this.totalExecutionTime = totalExecutionTime;
        this.totalTime = totalExecutionTime;
    }
    public String getTimeComplexity() { return timeComplexity; }
    public void setTimeComplexity(String timeComplexity) { this.timeComplexity = timeComplexity; }
}