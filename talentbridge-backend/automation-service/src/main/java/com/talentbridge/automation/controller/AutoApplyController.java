package com.talentbridge.automation.controller;

import com.talentbridge.automation.dto.RunResponse;
import com.talentbridge.automation.service.AutomationService;
import com.talentbridge.common.dto.ApiResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/automation")
public class AutoApplyController {

    private final AutomationService automationService;

    public AutoApplyController(AutomationService automationService) {
        this.automationService = automationService;
    }

    @PostMapping("/auto-apply/start")
    public ResponseEntity<ApiResponse<RunResponse>> start(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.status(HttpStatus.ACCEPTED)
                .body(ApiResponse.ok(automationService.startAutoApply(jwt.getSubject())));
    }

    @GetMapping("/runs/mine")
    public ResponseEntity<ApiResponse<List<RunResponse>>> myRuns(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.ok(ApiResponse.ok(automationService.myRuns(jwt.getSubject())));
    }

    @GetMapping("/runs/{id}")
    public ResponseEntity<ApiResponse<RunResponse>> getRun(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.ok(automationService.getRun(id)));
    }
}
