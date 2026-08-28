package com.talentbridge.notification.controller;

import com.talentbridge.common.dto.ApiResponse;
import com.talentbridge.notification.dto.FeedPostRequest;
import com.talentbridge.notification.dto.FeedPostResponse;
import com.talentbridge.notification.service.FeedService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/feed")
public class FeedController {

    private final FeedService feedService;

    public FeedController(FeedService feedService) {
        this.feedService = feedService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<FeedPostResponse>>> list(@RequestParam(defaultValue = "0") int page,
                                                                      @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.ok(feedService.list(PageRequest.of(page, size))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<FeedPostResponse>> create(@AuthenticationPrincipal Jwt jwt,
                                                                  @Valid @RequestBody FeedPostRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(feedService.create(jwt.getSubject(), request)));
    }
}
