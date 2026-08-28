package com.talentbridge.auth.service;

import com.talentbridge.auth.dto.AuthResponse;
import com.talentbridge.auth.dto.LoginRequest;
import com.talentbridge.auth.dto.RegisterRequest;
import com.talentbridge.auth.dto.UserResponse;
import com.talentbridge.auth.entity.AuthProvider;
import com.talentbridge.auth.entity.User;
import com.talentbridge.auth.repository.UserRepository;
import com.talentbridge.auth.security.TokenService;
import com.talentbridge.common.exception.BadRequestException;
import com.talentbridge.common.exception.ResourceNotFoundException;
import com.talentbridge.common.security.JwtUtils;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, TokenService tokenService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new BadRequestException("An account with this email already exists");
        }
        User user = User.builder()
                .email(request.email())
                .passwordHash(passwordEncoder.encode(request.password()))
                .fullName(request.fullName())
                .role(request.role())
                .provider(AuthProvider.LOCAL)
                .build();
        user = userRepository.save(user);
        return issueTokens(user);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));
        if (user.getPasswordHash() == null || !passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new BadRequestException("Invalid email or password");
        }
        return issueTokens(user);
    }

    public AuthResponse refresh(String refreshToken) {
        Claims claims;
        try {
            claims = tokenService.parseAndRequireType(refreshToken, JwtUtils.TOKEN_TYPE_REFRESH);
        } catch (JwtException e) {
            throw new BadRequestException("Invalid or expired refresh token");
        }
        User user = userRepository.findById(claims.getSubject())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return issueTokens(user);
    }

    public UserResponse getUser(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return UserResponse.from(user);
    }

    private AuthResponse issueTokens(User user) {
        String accessToken = tokenService.generateAccessToken(user);
        String refreshToken = tokenService.generateRefreshToken(user);
        return AuthResponse.of(accessToken, refreshToken, UserResponse.from(user));
    }
}
