package com.talentbridge.notification.controller;

import com.talentbridge.common.dto.ApiResponse;
import com.talentbridge.notification.dto.MessageRequest;
import com.talentbridge.notification.dto.MessageResponse;
import com.talentbridge.notification.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @GetMapping("/conversation/{otherUserId}")
    public ResponseEntity<ApiResponse<List<MessageResponse>>> conversation(@AuthenticationPrincipal Jwt jwt,
                                                                             @PathVariable String otherUserId) {
        return ResponseEntity.ok(ApiResponse.ok(messageService.conversation(jwt.getSubject(), otherUserId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<MessageResponse>> send(@AuthenticationPrincipal Jwt jwt,
                                                               @Valid @RequestBody MessageRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok(messageService.send(jwt.getSubject(), request)));
    }
}
