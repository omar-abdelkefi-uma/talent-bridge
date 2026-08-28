package com.talentbridge.job.repository;

import com.talentbridge.job.entity.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface JobApplicationRepository extends JpaRepository<JobApplication, String> {
    List<JobApplication> findBySeekerIdOrderByAppliedAtDesc(String seekerId);
    List<JobApplication> findByJobIdOrderByAppliedAtDesc(String jobId);
    Optional<JobApplication> findByJobIdAndSeekerId(String jobId, String seekerId);
    long countBySeekerId(String seekerId);
    long countBySeekerIdAndStatus(String seekerId, com.talentbridge.job.entity.ApplicationStatus status);
}
