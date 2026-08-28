package com.talentbridge.job.dto;

import com.talentbridge.job.entity.ApplicationSource;
import com.talentbridge.job.entity.ApplicationStatus;
import com.talentbridge.job.entity.JobApplication;

import java.time.Instant;

public record ApplicationResponse(
        String id, String jobId, String seekerId, ApplicationStatus status, ApplicationSource source,
        Instant appliedAt, Instant updatedAt
) {
    public static ApplicationResponse from(JobApplication a) {
        return new ApplicationResponse(a.getId(), a.getJobId(), a.getSeekerId(), a.getStatus(),
                a.getSource(), a.getAppliedAt(), a.getUpdatedAt());
    }
}
