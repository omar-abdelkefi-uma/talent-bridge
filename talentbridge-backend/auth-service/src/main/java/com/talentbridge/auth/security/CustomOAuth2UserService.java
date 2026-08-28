package com.talentbridge.auth.security;

import com.talentbridge.auth.entity.AuthProvider;
import com.talentbridge.auth.entity.User;
import com.talentbridge.auth.repository.UserRepository;
import com.talentbridge.common.security.Role;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import java.util.Map;

/**
 * Maps GitHub's and LinkedIn's differently-shaped userinfo responses onto our User entity.
 * Neither registration is configured with an issuer-uri, so Spring Security treats both as
 * plain OAuth2 clients (not OIDC) and routes them here rather than through an OidcUserService.
 */
@Service
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    private final UserRepository userRepository;

    public CustomOAuth2UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public OAuth2User loadUser(OAuth2UserRequest request) throws OAuth2AuthenticationException {
        OAuth2User oAuth2User = super.loadUser(request);
        String registrationId = request.getClientRegistration().getRegistrationId();

        ProviderProfile profile = switch (registrationId) {
            case "github" -> mapGithub(oAuth2User.getAttributes());
            case "linkedin" -> mapLinkedin(oAuth2User.getAttributes());
            default -> throw new OAuth2AuthenticationException("Unsupported OAuth2 provider: " + registrationId);
        };

        upsertUser(profile);
        return oAuth2User;
    }

    private ProviderProfile mapGithub(Map<String, Object> attrs) {
        String id = String.valueOf(attrs.get("id"));
        String email = (String) attrs.get("email");
        String name = (String) attrs.getOrDefault("name", attrs.get("login"));
        String avatar = (String) attrs.get("avatar_url");
        if (email == null) {
            // GitHub omits email when the user's primary email is private; fall back to a
            // deterministic placeholder so a User row can still be created and later verified.
            email = id + "+github@users.noreply.talentbridge.local";
        }
        return new ProviderProfile(AuthProvider.GITHUB, id, email, name, avatar);
    }

    private ProviderProfile mapLinkedin(Map<String, Object> attrs) {
        String id = String.valueOf(attrs.get("sub"));
        String email = (String) attrs.get("email");
        String name = (String) attrs.get("name");
        String avatar = (String) attrs.get("picture");
        return new ProviderProfile(AuthProvider.LINKEDIN, id, email, name, avatar);
    }

    private void upsertUser(ProviderProfile profile) {
        userRepository.findByProviderAndProviderId(profile.provider(), profile.providerId())
                .map(existing -> {
                    existing.setEmail(profile.email());
                    existing.setFullName(profile.name());
                    existing.setAvatarUrl(profile.avatar());
                    return userRepository.save(existing);
                })
                .orElseGet(() -> userRepository.save(User.builder()
                        .email(profile.email())
                        .fullName(profile.name())
                        .avatarUrl(profile.avatar())
                        .provider(profile.provider())
                        .providerId(profile.providerId())
                        .role(Role.SEEKER)
                        .build()));
    }

    private record ProviderProfile(AuthProvider provider, String providerId, String email, String name, String avatar) {
    }
}
