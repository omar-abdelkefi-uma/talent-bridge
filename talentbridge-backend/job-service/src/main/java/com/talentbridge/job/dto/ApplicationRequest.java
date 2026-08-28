package com.talentbridge.job.dto;

import com.talentbridge.job.entity.ApplicationSource;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ApplicationRequest(@NotBlank String jobId, @NotNull ApplicationSource source) {
}
