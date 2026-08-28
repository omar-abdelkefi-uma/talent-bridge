package com.talentbridge.user.dto;

import jakarta.validation.constraints.NotBlank;

public record CoverLetterRequest(@NotBlank String jobTitle, @NotBlank String companyName, @NotBlank String content) {
}
