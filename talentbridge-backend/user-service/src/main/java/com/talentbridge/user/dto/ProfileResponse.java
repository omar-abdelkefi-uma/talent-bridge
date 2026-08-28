package com.talentbridge.user.dto;

import com.talentbridge.common.security.Role;
import com.talentbridge.user.entity.UserProfile;

public record ProfileResponse(
        String userId, String email, String fullName, Role role,
        String headline, String bio, String location, String phone, String avatarUrl,
        int completionPercent
) {
    public static ProfileResponse from(UserProfile p, int completionPercent) {
        return new ProfileResponse(p.getUserId(), p.getEmail(), p.getFullName(), p.getRole(),
                p.getHeadline(), p.getBio(), p.getLocation(), p.getPhone(), p.getAvatarUrl(),
                completionPercent);
    }
}
