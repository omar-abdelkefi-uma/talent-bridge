package com.talentbridge.auth.security;

import com.talentbridge.auth.entity.AuthProvider;
import com.talentbridge.auth.entity.User;
import com.talentbridge.auth.repository.UserRepository;
import com.talentbridge.common.exception.ResourceNotFoundException;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;

/**
 * Runs once oauth2Login() has authenticated the user against GitHub/LinkedIn and
 * CustomOAuth2UserService has upserted the User row. Issues our own JWT pair and hands the
 * browser back to the Angular app instead of leaving it on a Spring-rendered page.
 */
@Component
public class OAuth2AuthenticationSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final TokenService tokenService;
    private final String authorizedRedirectUri;

    public OAuth2AuthenticationSuccessHandler(UserRepository userRepository,
                                               TokenService tokenService,
                                               @Value("${app.oauth2.authorized-redirect-uri}") String authorizedRedirectUri) {
        this.userRepository = userRepository;
        this.tokenService = tokenService;
        this.authorizedRedirectUri = authorizedRedirectUri;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
                                         Authentication authentication) throws IOException, ServletException {
        String registrationId = extractRegistrationId(request);
        AuthProvider provider = AuthProvider.valueOf(registrationId.toUpperCase());
        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String providerId = provider == AuthProvider.GITHUB
                ? String.valueOf(oAuth2User.getAttributes().get("id"))
                : String.valueOf(oAuth2User.getAttributes().get("sub"));

        User user = userRepository.findByProviderAndProviderId(provider, providerId)
                .orElseThrow(() -> new ResourceNotFoundException("User not provisioned for OAuth2 login"));

        String accessToken = tokenService.generateAccessToken(user);
        String refreshToken = tokenService.generateRefreshToken(user);

        String targetUrl = UriComponentsBuilder.fromUriString(authorizedRedirectUri)
                .queryParam("accessToken", accessToken)
                .queryParam("refreshToken", refreshToken)
                .build().toUriString();

        clearAuthenticationAttributes(request);
        getRedirectStrategy().sendRedirect(request, response, targetUrl);
    }

    private String extractRegistrationId(HttpServletRequest request) {
        // e.g. /login/oauth2/code/github -> "github"
        String uri = request.getRequestURI();
        return uri.substring(uri.lastIndexOf('/') + 1);
    }
}
