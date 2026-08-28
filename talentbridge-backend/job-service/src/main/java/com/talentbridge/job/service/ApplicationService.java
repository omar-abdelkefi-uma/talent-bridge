package com.talentbridge.job.service;

import com.talentbridge.common.exception.BadRequestException;
import com.talentbridge.common.exception.ResourceNotFoundException;
import com.talentbridge.job.dto.ApplicationRequest;
import com.talentbridge.job.dto.ApplicationResponse;
import com.talentbridge.job.dto.DashboardStatsResponse;
import com.talentbridge.job.entity.ApplicationStatus;
import com.talentbridge.job.entity.JobApplication;
import com.talentbridge.job.repository.JobApplicationRepository;
import com.talentbridge.job.repository.JobRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final JobRepository jobRepository;

    public ApplicationService(JobApplicationRepository applicationRepository, JobRepository jobRepository) {
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
    }

    public List<ApplicationResponse> mine(String seekerId) {
        return applicationRepository.findBySeekerIdOrderByAppliedAtDesc(seekerId).stream()
                .map(ApplicationResponse::from)
                .toList();
    }

    public List<ApplicationResponse> forJob(String jobId) {
        return applicationRepository.findByJobIdOrderByAppliedAtDesc(jobId).stream()
                .map(ApplicationResponse::from)
                .toList();
    }

    public DashboardStatsResponse stats(String seekerId) {
        long sent = applicationRepository.countBySeekerId(seekerId);
        long interviews = applicationRepository.countBySeekerIdAndStatus(seekerId, ApplicationStatus.INTERVIEW);
        return new DashboardStatsResponse(sent, interviews);
    }

    @Transactional
    public ApplicationResponse apply(String seekerId, ApplicationRequest request) {
        if (!jobRepository.existsById(request.jobId())) {
            throw new ResourceNotFoundException("Job not found: " + request.jobId());
        }
        if (applicationRepository.findByJobIdAndSeekerId(request.jobId(), seekerId).isPresent()) {
            throw new BadRequestException("Already applied to this job");
        }
        JobApplication application = JobApplication.builder()
                .jobId(request.jobId())
                .seekerId(seekerId)
                .source(request.source())
                .status(ApplicationStatus.SENT)
                .build();
        return ApplicationResponse.from(applicationRepository.save(application));
    }

    @Transactional
    public ApplicationResponse updateStatus(String id, ApplicationStatus status) {
        JobApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found: " + id));
        application.setStatus(status);
        return ApplicationResponse.from(applicationRepository.save(application));
    }
}
