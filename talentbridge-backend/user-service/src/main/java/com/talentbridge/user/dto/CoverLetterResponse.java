package com.talentbridge.user.dto;

import com.talentbridge.user.entity.CoverLetter;

import java.time.Instant;

public record CoverLetterResponse(
        String id, String userId, String jobTitle, String companyName, String content,
        Instant createdAt, Instant updatedAt
) {
    public static CoverLetterResponse from(CoverLetter c) {
        return new CoverLetterResponse(c.getId(), c.getUserId(), c.getJobTitle(), c.getCompanyName(),
                c.getContent(), c.getCreatedAt(), c.getUpdatedAt());
    }
}
