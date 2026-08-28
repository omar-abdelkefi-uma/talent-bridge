package com.talentbridge.notification.dto;

import jakarta.validation.constraints.NotBlank;

public record MessageRequest(@NotBlank String recipientId, @NotBlank String content) {
}
