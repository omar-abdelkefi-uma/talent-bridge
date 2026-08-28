package com.talentbridge.automation.dto;

import com.talentbridge.automation.entity.AutomationStep;
import com.talentbridge.automation.entity.StepStatus;

import java.time.Instant;

public record StepResponse(String id, String name, String detail, StepStatus status, Instant occurredAt) {
    public static StepResponse from(AutomationStep s) {
        return new StepResponse(s.getId(), s.getName(), s.getDetail(), s.getStatus(), s.getOccurredAt());
    }
}
