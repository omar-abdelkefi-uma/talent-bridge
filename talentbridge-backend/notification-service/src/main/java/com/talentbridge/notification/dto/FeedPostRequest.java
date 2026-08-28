package com.talentbridge.notification.dto;

import jakarta.validation.constraints.NotBlank;

public record FeedPostRequest(@NotBlank String content) {
}
