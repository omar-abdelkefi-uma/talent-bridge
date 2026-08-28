package com.talentbridge.user.controller;

import com.talentbridge.common.dto.ApiResponse;
import com.talentbridge.common.security.JwtUtils;
import com.talentbridge.common.security.Role;
import com.talentbridge.user.dto.ProfileResponse;
import com.talentbridge.user.dto.ProfileUpdateRequest;
import com.talentbridge.user.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping("/me/profile")
    public ResponseEntity<ApiResponse<ProfileResponse>> myProfile(@AuthenticationPrincipal Jwt jwt) {
        return ResponseEntity.ok(ApiResponse.ok(
                profileService.getProfile(jwt.getSubject(), email(jwt), fullName(jwt), role(jwt))));
    }

    @PutMapping("/me/profile")
    public ResponseEntity<ApiResponse<ProfileResponse>> updateMyProfile(@AuthenticationPrincipal Jwt jwt,
                                                                         @Valid @RequestBody ProfileUpdateRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(
                profileService.updateProfile(jwt.getSubject(), email(jwt), fullName(jwt), role(jwt), request)));
    }

    private String email(Jwt jwt) {
        return jwt.getClaimAsString(JwtUtils.CLAIM_EMAIL);
    }

    private String fullName(Jwt jwt) {
        return jwt.getClaimAsString(JwtUtils.CLAIM_FULL_NAME);
    }

    private Role role(Jwt jwt) {
        List<String> roles = jwt.getClaimAsStringList(JwtUtils.CLAIM_ROLES);
        return roles == null || roles.isEmpty() ? Role.SEEKER : Role.valueOf(roles.get(0));
    }
}
