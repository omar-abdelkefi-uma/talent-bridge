package com.talentbridge.gateway.security;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

/**
 * @Value can't bind a YAML sequence (security.public-paths: - /a - /b) directly to a List -
 * it only resolves a single flat property key. @ConfigurationProperties handles the indexed
 * "security.public-paths[0]", "[1]", ... keys Boot generates from that YAML list correctly.
 */
@ConfigurationProperties(prefix = "security")
public record SecurityProperties(List<String> publicPaths) {
}
