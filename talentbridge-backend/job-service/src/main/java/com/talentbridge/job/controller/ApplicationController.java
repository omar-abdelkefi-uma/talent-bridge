package com.talentbridge.job.controller;

import com.talentbridge.common.dto.ApiResponse;
import com.talentbridge.job.dto.ApplicationRequest;
import com.talentbridge.job.dto.ApplicationResponse;
import com.talentbridge.job.dto.ApplicationStatusUpdateRequest;
import com.talentbridge.job.dto.DashboardStatsResponse;
import com.talentbridge.job.service.ApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @GetMapping("/mine")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> mine(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.ok(ApiResponse.ok(applicationService.mine(jwt.getSubject())));
    }

    @GetMapping("/mine/stats")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> stats(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.ok(ApiResponse.ok(applicationService.stats(jwt.getSubject())));
    }

    @GetMapping("/job/{jobId}")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> forJob(@PathVariable String jobId) {
        return ResponseEntity.ok(ApiResponse.ok(applicationService.forJob(jobId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ApplicationResponse>> apply(@AuthenticationPrincipal Jwt jwt,
                                                                    @Valid @RequestBody ApplicationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(applicationService.apply(jwt.getSubject(), request)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<ApplicationResponse>> updateStatus(@PathVariable String id,
                                                                           @Valid @RequestBody ApplicationStatusUpdateRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(applicationService.updateStatus(id, request.status())));
    }
}
