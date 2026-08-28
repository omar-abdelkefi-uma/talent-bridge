package com.talentbridge.job.controller;

import com.talentbridge.common.dto.ApiResponse;
import com.talentbridge.job.dto.JobRequest;
import com.talentbridge.job.dto.JobResponse;
import com.talentbridge.job.service.JobService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<JobResponse>>> search(
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(ApiResponse.ok(jobService.search(q, pageable)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<JobResponse>> get(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.ok(jobService.get(id)));
    }

    @GetMapping("/mine")
    public ResponseEntity<ApiResponse<Page<JobResponse>>> mine(@AuthenticationPrincipal Jwt jwt,
                                                                 @RequestParam(defaultValue = "0") int page,
                                                                 @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.ok(jobService.byRecruiter(jwt.getSubject(), PageRequest.of(page, size))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<JobResponse>> create(@AuthenticationPrincipal Jwt jwt,
                                                             @Valid @RequestBody JobRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(jobService.create(jwt.getSubject(), request)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<JobResponse>> update(@AuthenticationPrincipal Jwt jwt,
                                                             @PathVariable String id,
                                                             @Valid @RequestBody JobRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(jobService.update(jwt.getSubject(), id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal Jwt jwt, @PathVariable String id) {
        jobService.delete(jwt.getSubject(), id);
        return ResponseEntity.noContent().build();
    }
}
