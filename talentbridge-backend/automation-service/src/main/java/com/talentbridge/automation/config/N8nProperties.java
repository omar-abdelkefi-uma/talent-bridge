package com.talentbridge.automation.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "n8n")
public record N8nProperties(String baseUrl, Webhook webhook, AutoApply autoApply) {
    public record Webhook(String inboundSecret) {
    }

    public record AutoApply(String triggerPath) {
    }
}
