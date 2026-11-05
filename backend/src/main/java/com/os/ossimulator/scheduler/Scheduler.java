package com.os.ossimulator.scheduler;

import com.os.ossimulator.model.Process;
import java.util.List;

public interface Scheduler {
    ScheduleResult schedule(List<Process> processes);
}