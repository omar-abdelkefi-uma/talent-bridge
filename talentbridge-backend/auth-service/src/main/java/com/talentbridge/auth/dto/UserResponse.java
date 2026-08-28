package com.talentbridge.auth.dto;

import com.talentbridge.auth.entity.AuthProvider;
import com.talentbridge.auth.entity.User;
import com.talentbridge.common.security.Role;

public record UserResponse(
        String id,
        String email,
        String fullName,
        Role role,
        AuthProvider provider,
        String avatarUrl
) {
    public static UserResponse from(User user) {
        return new UserResponse(user.getId(), user.getEmail(), user.getFullName(),
                user.getRole(), user.getProvider(), user.getAvatarUrl());
    }
}
