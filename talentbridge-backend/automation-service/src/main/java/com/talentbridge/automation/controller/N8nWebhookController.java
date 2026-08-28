package com.talentbridge.automation.controller;

import com.talentbridge.automation.config.N8nProperties;
import com.talentbridge.automation.dto.WebhookCallbackRequest;
import com.talentbridge.automation.service.AutomationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** n8n calls back here with pipeline progress. Authenticated by a shared secret, not a user JWT. */
@RestController
@RequestMapping("/api/automation/webhook")
public class N8nWebhookController {

    private final AutomationService automationService;
    private final N8nProperties n8nProperties;

    public N8nWebhookController(AutomationService automationService, N8nProperties n8nProperties) {
        this.automationService = automationService;
        this.n8nProperties = n8nProperties;
    }

    @PostMapping("/callback")
    public ResponseEntity<Void> callback(@RequestHeader("X-Webhook-Secret") String secret,
                                          @Valid @RequestBody WebhookCallbackRequest request) {
        if (!n8nProperties.webhook().inboundSecret().equals(secret)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        automationService.handleCallback(request);
        return ResponseEntity.ok().build();
    }
}
