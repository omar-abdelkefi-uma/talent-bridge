package com.talentbridge.user.dto;

import jakarta.validation.constraints.Size;

public record ProfileUpdateRequest(
        @Size(max = 150) String headline,
        @Size(max = 2000) String bio,
        @Size(max = 150) String location,
        @Size(max = 30) String phone,
        String avatarUrl
) {
}
