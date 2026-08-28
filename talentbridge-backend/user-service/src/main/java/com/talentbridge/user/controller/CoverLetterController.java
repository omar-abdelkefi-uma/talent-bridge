package com.talentbridge.user.controller;

import com.talentbridge.common.dto.ApiResponse;
import com.talentbridge.user.dto.CoverLetterRequest;
import com.talentbridge.user.dto.CoverLetterResponse;
import com.talentbridge.user.service.CoverLetterService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cover-letters")
public class CoverLetterController {

    private final CoverLetterService coverLetterService;

    public CoverLetterController(CoverLetterService coverLetterService) {
        this.coverLetterService = coverLetterService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CoverLetterResponse>>> list(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.ok(ApiResponse.ok(coverLetterService.list(jwt.getSubject())));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CoverLetterResponse>> create(@AuthenticationPrincipal Jwt jwt,
                                                                     @Valid @RequestBody CoverLetterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(coverLetterService.create(jwt.getSubject(), request)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CoverLetterResponse>> update(@AuthenticationPrincipal Jwt jwt,
                                                                     @PathVariable String id,
                                                                     @Valid @RequestBody CoverLetterRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(coverLetterService.update(jwt.getSubject(), id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal Jwt jwt, @PathVariable String id) {
        coverLetterService.delete(jwt.getSubject(), id);
        return ResponseEntity.noContent().build();
    }
}
