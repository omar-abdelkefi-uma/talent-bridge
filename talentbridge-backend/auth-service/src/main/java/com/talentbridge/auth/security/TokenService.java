package com.talentbridge.auth.security;

import com.talentbridge.auth.entity.User;
import com.talentbridge.common.security.JwtUtils;
import io.jsonwebtoken.Claims;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.List;

@Service
public class TokenService {

    private final SecretKey key;
    private final JwtProperties properties;

    public TokenService(JwtProperties properties) {
        this.properties = properties;
        this.key = JwtUtils.key(properties.secret());
    }

    public String generateAccessToken(User user) {
        return JwtUtils.generateToken(key, user.getId(), user.getEmail(), user.getFullName(),
                List.of(user.getRole().name()), JwtUtils.TOKEN_TYPE_ACCESS, properties.accessTokenTtlMs());
    }

    public String generateRefreshToken(User user) {
        return JwtUtils.generateToken(key, user.getId(), user.getEmail(), user.getFullName(),
                List.of(user.getRole().name()), JwtUtils.TOKEN_TYPE_REFRESH, properties.refreshTokenTtlMs());
    }

    /** @throws io.jsonwebtoken.JwtException if the token is expired, malformed, or forged. */
    public Claims parseAndRequireType(String token, String expectedType) {
        Claims claims = JwtUtils.parseClaims(key, token);
        if (!expectedType.equals(claims.get(JwtUtils.CLAIM_TOKEN_TYPE, String.class))) {
            throw new io.jsonwebtoken.JwtException("Unexpected token type, expected " + expectedType);
        }
        return claims;
    }
}
