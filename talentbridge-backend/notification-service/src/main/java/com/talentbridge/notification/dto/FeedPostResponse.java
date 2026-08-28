package com.talentbridge.notification.dto;

import com.talentbridge.notification.entity.FeedPost;

import java.time.Instant;

public record FeedPostResponse(String id, String authorId, String content, int likesCount, Instant createdAt) {
    public static FeedPostResponse from(FeedPost p) {
        return new FeedPostResponse(p.getId(), p.getAuthorId(), p.getContent(), p.getLikesCount(), p.getCreatedAt());
    }
}
