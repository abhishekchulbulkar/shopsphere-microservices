
package com.abhi.config;

import java.nio.charset.StandardCharsets;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Value("${jwt.secret}")
    private String jwtSecret;

    @Bean
    public JwtDecoder jwtDecoder() {

        SecretKey key = new SecretKeySpec(
                jwtSecret.getBytes(StandardCharsets.UTF_8),
                "HmacSHA384"
        );

        return NimbusJwtDecoder.withSecretKey(key)
                .macAlgorithm(MacAlgorithm.HS384)
                .build();
    }

    @Bean
    public JwtAuthenticationConverter jwtAuthenticationConverter() {

        JwtAuthenticationConverter converter =
                new JwtAuthenticationConverter();

        converter.setJwtGrantedAuthoritiesConverter(jwt ->
                java.util.List.of(
                    new SimpleGrantedAuthority(
                        "ROLE_" + jwt.getClaimAsString("role")
                    )
                )
        );

        return converter;
    }
    
    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .authorizeHttpRequests(auth -> auth

            	    // Public documentation
            	    .requestMatchers(
            	        "/swagger-ui/**",
            	        "/v3/api-docs/**"
            	    ).permitAll()

            	    // Create order: USER + ADMIN
            	    .requestMatchers("/api/order/create")
            	    .hasAnyRole("USER", "ADMIN")

            	    // Get order by ID: USER + ADMIN
            	    .requestMatchers("/api/order/get/**")
            	    .hasAnyRole("USER", "ADMIN")

            	    // Get all orders: ADMIN +user 
            	    .requestMatchers("/api/order/getall")
            	    .hasAnyRole("USER", "ADMIN")

            	    // Cancel order: USER + ADMIN
            	    .requestMatchers("/api/order/cancel/**")
            	    .hasAnyRole("USER", "ADMIN")

            	    // Update order: ADMIN only
            	    .requestMatchers("/api/order/update/**")
            	    .hasRole("ADMIN")

            	    // Allow error dispatch
            	    .requestMatchers(
                        "/actuator/health",
                        "/actuator/health/**"
                    ).permitAll()

                    .requestMatchers("/error").permitAll()

            	    // All other requests require authentication
            	    .anyRequest().authenticated()
            	)
            
            
            

            .oauth2ResourceServer(oauth2 ->
                oauth2.jwt(jwt ->
                    jwt.jwtAuthenticationConverter(
                        jwtAuthenticationConverter()
                    )
                )
            );

        return http.build();
    }
}
