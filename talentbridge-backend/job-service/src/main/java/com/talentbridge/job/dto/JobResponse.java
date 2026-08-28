package com.talentbridge.job.dto;

import com.talentbridge.job.entity.Job;

import java.time.Instant;

public record JobResponse(
        String id, String title, String company, String location, boolean remote,
        String description, Integer salaryMin, Integer salaryMax, String recruiterId, Instant postedAt
) {
    public static JobResponse from(Job job) {
        return new JobResponse(job.getId(), job.getTitle(), job.getCompany(), job.getLocation(),
                job.isRemote(), job.getDescription(), job.getSalaryMin(), job.getSalaryMax(),
                job.getRecruiterId(), job.getPostedAt());
    }
}
