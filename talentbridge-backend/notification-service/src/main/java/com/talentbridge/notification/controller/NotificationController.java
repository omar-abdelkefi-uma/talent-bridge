package com.talentbridge.notification.controller;

import com.talentbridge.common.dto.ApiResponse;
import com.talentbridge.notification.dto.NotificationResponse;
import com.talentbridge.notification.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<NotificationResponse>>> mine(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.ok(ApiResponse.ok(notificationService.mine(jwt.getSubject())));
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<ApiResponse<NotificationResponse>> markRead(@AuthenticationPrincipal Jwt jwt,
                                                                        @PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.ok(notificationService.markRead(jwt.getSubject(), id)));
    }
}
