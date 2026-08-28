package com.talentbridge.notification.dto;

import com.talentbridge.notification.entity.Message;

import java.time.Instant;

public record MessageResponse(String id, String senderId, String recipientId, String content,
                               Instant sentAt, Instant readAt) {
    public static MessageResponse from(Message m) {
        return new MessageResponse(m.getId(), m.getSenderId(), m.getRecipientId(), m.getContent(),
                m.getSentAt(), m.getReadAt());
    }
}
