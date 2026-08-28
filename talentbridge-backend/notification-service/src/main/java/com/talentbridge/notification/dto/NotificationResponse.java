package com.talentbridge.notification.dto;

import com.talentbridge.notification.entity.Notification;

import java.time.Instant;

public record NotificationResponse(String id, String type, String message, boolean read, Instant createdAt) {
    public static NotificationResponse from(Notification n) {
        return new NotificationResponse(n.getId(), n.getType(), n.getMessage(), n.isRead(), n.getCreatedAt());
    }
}
