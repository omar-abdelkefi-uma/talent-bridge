package com.talentbridge.user.service;

import com.talentbridge.common.security.Role;
import com.talentbridge.user.dto.ProfileResponse;
import com.talentbridge.user.dto.ProfileUpdateRequest;
import com.talentbridge.user.entity.Resume;
import com.talentbridge.user.entity.UserProfile;
import com.talentbridge.user.repository.ResumeRepository;
import com.talentbridge.user.repository.UserProfileRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileService {

    private final UserProfileRepository profileRepository;
    private final ResumeRepository resumeRepository;

    public ProfileService(UserProfileRepository profileRepository, ResumeRepository resumeRepository) {
        this.profileRepository = profileRepository;
        this.resumeRepository = resumeRepository;
    }

    /**
     * auth-service only puts identity in the JWT; the profile row is created lazily on first
     * touch, and its name/email are kept in sync with the JWT on every call (auth-service is
     * the source of truth for those two fields, not this service).
     */
    @Transactional
    public UserProfile getOrCreate(String userId, String email, String fullName, Role role) {
        UserProfile profile = profileRepository.findById(userId)
                .orElseGet(() -> UserProfile.builder().userId(userId).role(role).build());
        profile.setEmail(email);
        profile.setFullName(fullName);
        return profileRepository.save(profile);
    }

    @Transactional
    public ProfileResponse updateProfile(String userId, String email, String fullName, Role role, ProfileUpdateRequest request) {
        UserProfile profile = getOrCreate(userId, email, fullName, role);
        profile.setHeadline(request.headline());
        profile.setBio(request.bio());
        profile.setLocation(request.location());
        profile.setPhone(request.phone());
        if (request.avatarUrl() != null) {
            profile.setAvatarUrl(request.avatarUrl());
        }
        profile = profileRepository.save(profile);
        return ProfileResponse.from(profile, computeCompletion(profile));
    }

    public ProfileResponse getProfile(String userId, String email, String fullName, Role role) {
        UserProfile profile = getOrCreate(userId, email, fullName, role);
        return ProfileResponse.from(profile, computeCompletion(profile));
    }

    private int computeCompletion(UserProfile profile) {
        int total = 6;
        int filled = 0;
        if (notBlank(profile.getFullName())) filled++;
        if (notBlank(profile.getHeadline())) filled++;
        if (notBlank(profile.getBio())) filled++;
        if (notBlank(profile.getLocation())) filled++;
        if (notBlank(profile.getPhone())) filled++;
        Resume resume = resumeRepository.findById(profile.getUserId()).orElse(null);
        if (resume != null && notBlank(resume.getContentJson())) filled++;
        return Math.round(100f * filled / total);
    }

    private boolean notBlank(String s) {
        return s != null && !s.isBlank();
    }
}
