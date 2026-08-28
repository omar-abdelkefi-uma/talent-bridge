package com.talentbridge.job.dto;

import jakarta.validation.constraints.NotBlank;

public record JobRequest(
        @NotBlank String title,
        @NotBlank String company,
        String location,
        boolean remote,
        String description,
        Integer salaryMin,
        Integer salaryMax
) {
}
