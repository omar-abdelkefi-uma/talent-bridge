package com.talentbridge.user.dto;

import jakarta.validation.constraints.NotBlank;

public record ResumeUpdateRequest(@NotBlank String contentJson, String fileName) {
}
