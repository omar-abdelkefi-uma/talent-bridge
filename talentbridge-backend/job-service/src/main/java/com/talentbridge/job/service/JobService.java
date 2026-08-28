package com.talentbridge.job.service;

import com.talentbridge.common.exception.ResourceNotFoundException;
import com.talentbridge.job.dto.JobRequest;
import com.talentbridge.job.dto.JobResponse;
import com.talentbridge.job.entity.Job;
import com.talentbridge.job.repository.JobRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class JobService {

    private final JobRepository jobRepository;

    public JobService(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public Page<JobResponse> search(String query, Pageable pageable) {
        Page<Job> page = (query == null || query.isBlank())
                ? jobRepository.findAll(pageable)
                : jobRepository.findByTitleContainingIgnoreCaseOrCompanyContainingIgnoreCase(query, query, pageable);
        return page.map(JobResponse::from);
    }

    public JobResponse get(String id) {
        return jobRepository.findById(id).map(JobResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + id));
    }

    public Page<JobResponse> byRecruiter(String recruiterId, Pageable pageable) {
        return jobRepository.findByRecruiterId(recruiterId, pageable).map(JobResponse::from);
    }

    @Transactional
    public JobResponse create(String recruiterId, JobRequest request) {
        Job job = Job.builder()
                .title(request.title())
                .company(request.company())
                .location(request.location())
                .remote(request.remote())
                .description(request.description())
                .salaryMin(request.salaryMin())
                .salaryMax(request.salaryMax())
                .recruiterId(recruiterId)
                .build();
        return JobResponse.from(jobRepository.save(job));
    }

    @Transactional
    public JobResponse update(String recruiterId, String id, JobRequest request) {
        Job job = jobRepository.findById(id)
                .filter(j -> j.getRecruiterId().equals(recruiterId))
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + id));
        job.setTitle(request.title());
        job.setCompany(request.company());
        job.setLocation(request.location());
        job.setRemote(request.remote());
        job.setDescription(request.description());
        job.setSalaryMin(request.salaryMin());
        job.setSalaryMax(request.salaryMax());
        return JobResponse.from(jobRepository.save(job));
    }

    @Transactional
    public void delete(String recruiterId, String id) {
        Job job = jobRepository.findById(id)
                .filter(j -> j.getRecruiterId().equals(recruiterId))
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + id));
        jobRepository.delete(job);
    }
}
