package com.talentbridge.common.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.List;
import java.util.UUID;

/**
 * Shared HS256 JWT helper. auth-service uses it to issue access/refresh tokens; every other
 * service uses the same JWT_SECRET (via Spring Security's resource-server JWT decoder) to
 * validate them independently, so no service other than auth-service needs to depend on this
 * class directly for issuance.
 */
public final class JwtUtils {

    public static final String CLAIM_ROLES = "roles";
    public static final String CLAIM_EMAIL = "email";
    public static final String CLAIM_FULL_NAME = "fullName";
    public static final String CLAIM_TOKEN_TYPE = "type";
    public static final String TOKEN_TYPE_ACCESS = "access";
    public static final String TOKEN_TYPE_REFRESH = "refresh";

    private JwtUtils() {
    }

    public static SecretKey key(String base64Secret) {
        return Keys.hmacShaKeyFor(java.util.Base64.getDecoder().decode(base64Secret));
    }

    public static String generateToken(SecretKey key, String subject, String email, String fullName,
                                        List<String> roles, String tokenType, long ttlMillis) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + ttlMillis);
        return Jwts.builder()
                .id(UUID.randomUUID().toString())
                .subject(subject)
                .claim(CLAIM_EMAIL, email)
                .claim(CLAIM_FULL_NAME, fullName)
                .claim(CLAIM_ROLES, roles)
                .claim(CLAIM_TOKEN_TYPE, tokenType)
                .issuedAt(now)
                .expiration(expiry)
                // Pinned explicitly: jjwt's no-arg signWith(key) picks the strongest HMAC
                // algorithm the key size allows (HS384/HS512 for long secrets), but every
                // resource server here decodes with NimbusJwtDecoder.withSecretKey(...), which
                // defaults to expecting HS256 - a mismatch fails decoding with "Another
                // algorithm expected".
                .signWith(key, Jwts.SIG.HS256)
                .compact();
    }

    public static Claims parseClaims(SecretKey key, String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}
