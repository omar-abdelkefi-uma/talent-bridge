package com.talentbridge.automation.dto;

import com.talentbridge.automation.entity.AutomationRun;
import com.talentbridge.automation.entity.RunStatus;

import java.time.Instant;
import java.util.List;

public record RunResponse(String id, String userId, RunStatus status, Instant startedAt,
                           Instant completedAt, List<StepResponse> steps) {
    public static RunResponse from(AutomationRun run) {
        List<StepResponse> steps = run.getSteps().stream().map(StepResponse::from).toList();
        return new RunResponse(run.getId(), run.getUserId(), run.getStatus(), run.getStartedAt(),
                run.getCompletedAt(), steps);
    }
}
