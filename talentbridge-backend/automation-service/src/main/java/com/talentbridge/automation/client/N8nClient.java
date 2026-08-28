package com.talentbridge.automation.client;

import com.talentbridge.automation.config.N8nProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Component
public class N8nClient {

    private static final Logger log = LoggerFactory.getLogger(N8nClient.class);

    private final RestClient restClient;
    private final N8nProperties properties;

    public N8nClient(N8nProperties properties) {
        this.properties = properties;
        this.restClient = RestClient.builder().baseUrl(properties.baseUrl()).build();
    }

    /** Fires the auto-apply workflow. n8n reports progress asynchronously via the webhook callback. */
    public void triggerAutoApply(String runId, String userId) {
        try {
            restClient.post()
                    .uri(properties.autoApply().triggerPath())
                    .body(Map.of("runId", runId, "userId", userId))
                    .retrieve()
                    .toBodilessEntity();
        } catch (Exception e) {
            log.warn("Failed to trigger n8n auto-apply workflow for run {}: {}", runId, e.getMessage());
        }
    }
}
