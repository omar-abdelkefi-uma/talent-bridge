package com.talentbridge.user.dto;

import com.talentbridge.user.entity.Resume;

import java.time.Instant;

public record ResumeResponse(String userId, String contentJson, String fileName, Instant updatedAt) {
    public static ResumeResponse from(Resume r) {
        return new ResumeResponse(r.getUserId(), r.getContentJson(), r.getFileName(), r.getUpdatedAt());
    }
}
