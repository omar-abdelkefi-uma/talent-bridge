package com.talentbridge.automation.dto;

import com.talentbridge.automation.entity.StepStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/** Payload n8n posts back to /api/automation/webhook/callback as each pipeline node completes. */
public record WebhookCallbackRequest(
        @NotBlank String runId,
        @NotBlank String stepName,
        @NotNull StepStatus status,
        String detail
) {
}
