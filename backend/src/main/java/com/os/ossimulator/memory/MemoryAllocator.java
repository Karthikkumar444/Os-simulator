package com.os.ossimulator.memory;

import com.os.ossimulator.model.Process;
import java.util.List;

public interface MemoryAllocator {
    MemoryResult allocate(List<MemoryBlock> blocks, List<Process> processes);
}