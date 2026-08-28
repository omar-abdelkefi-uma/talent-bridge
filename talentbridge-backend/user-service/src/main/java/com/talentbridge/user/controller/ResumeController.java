package com.talentbridge.user.controller;

import com.talentbridge.common.dto.ApiResponse;
import com.talentbridge.user.dto.ResumeResponse;
import com.talentbridge.user.dto.ResumeUpdateRequest;
import com.talentbridge.user.service.ResumeService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {

    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<ResumeResponse>> myResume(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.ok(ApiResponse.ok(resumeService.getResume(jwt.getSubject())));
    }

    @PutMapping("/me")
    public ResponseEntity<ApiResponse<ResumeResponse>> updateMyResume(@AuthenticationPrincipal Jwt jwt,
                                                                       @Valid @RequestBody ResumeUpdateRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(resumeService.upsert(jwt.getSubject(), request)));
    }
}
