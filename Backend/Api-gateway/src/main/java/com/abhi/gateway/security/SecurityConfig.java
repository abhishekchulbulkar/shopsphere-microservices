package com.abhi.gateway.security;


import java.util.Arrays;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import jakarta.servlet.http.HttpServletResponse;

import org.springframework.http.HttpMethod;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }
    
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        // Allow requests from our React frontend
        configuration.setAllowedOrigins(
            Arrays.asList(
                "http://localhost:5173",
                "https://e-commerce-microservices-nine.vercel.app",
                "https://shopspherebyabhi.vercel.app"
            )
        );

        // Allowed HTTP methods
        configuration.setAllowedMethods(
            Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
        );

        // Allow JSON and Authorization headers
        configuration.setAllowedHeaders(
            Arrays.asList("*")
        );

        // Allow Authorization header in responses
        configuration.setExposedHeaders(
            Arrays.asList("Authorization")
        );

        // We are not using cookie-based authentication
        configuration.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
        .csrf(csrf -> csrf.disable())

        .cors(cors -> cors.configurationSource(corsConfigurationSource()))

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )
            .exceptionHandling(exception -> exception
                    .authenticationEntryPoint((request, response, authException) ->
                        response.sendError(
                            HttpServletResponse.SC_UNAUTHORIZED,
                            "Unauthorized"
                        )
                    )
                    .accessDeniedHandler((request, response, accessDeniedException) ->
                        response.sendError(
                            HttpServletResponse.SC_FORBIDDEN,
                            "Forbidden"
                        )
                    )
                )

            .authorizeHttpRequests(auth -> auth
                
                    // Public authentication APIs
                    .requestMatchers(
                        "/auth/register",
                        "/auth/login"
                    ).permitAll()
                    
                    
                 // Customer management - ADMIN only
                    .requestMatchers(
                        HttpMethod.GET,
                        "/auth/customers"
                    ).hasRole("ADMIN")
                    
                    
                    .requestMatchers("/actuator/**")
                    .permitAll()
                    
                    .requestMatchers(
                            "/swagger-ui/**",
                            "/v3/api-docs/**"
                        ).permitAll()
                    
                   
                    
                    // Product read operations - USER and ADMIN
                 // Product read operations - PUBLIC
                    .requestMatchers(
                        HttpMethod.GET,
                        "/api/products/**"
                    ).permitAll()

                    // Product write operations - ADMIN only
                    .requestMatchers(
                        org.springframework.http.HttpMethod.POST,
                        "/api/products/**"
                    ).hasRole("ADMIN")

                    .requestMatchers(
                        org.springframework.http.HttpMethod.PUT,
                        "/api/products/**"
                    ).hasRole("ADMIN")

                    .requestMatchers(
                        org.springframework.http.HttpMethod.DELETE,
                        "/api/products/**"
                    ).hasRole("ADMIN")

                 // Create order - USER + ADMIN
                    .requestMatchers(
                        HttpMethod.POST,
                        "/api/order/create"
                    ).hasAnyRole("USER", "ADMIN")

                    // Get all orders - ADMIN only
                    .requestMatchers(
                            HttpMethod.GET,
                            "/api/order/getall"
                        ).hasAnyRole("USER", "ADMIN")

                    // Get order by ID - USER + ADMIN
                    .requestMatchers(
                        HttpMethod.GET,
                        "/api/order/get/**"
                    ).hasAnyRole("USER", "ADMIN")

                    // Update order status - ADMIN only
                    .requestMatchers(
                        HttpMethod.PUT,
                        "/api/order/update/**"
                    ).hasRole("ADMIN")

                    // Cancel order - USER + ADMIN
                    .requestMatchers(
                        HttpMethod.PUT,
                        "/api/order/cancel/**"
                    ).hasAnyRole("USER", "ADMIN")
                    
                 // Allow preflight requests
                    .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                    // Inventory read operations - USER and ADMIN
                    .requestMatchers(
                        HttpMethod.GET,
                        "/api/inventory/**"
                    ).hasAnyRole("USER", "ADMIN")

                    // All other inventory operations - ADMIN only
                    .requestMatchers(
                        "/api/inventory/**"
                    ).hasRole("ADMIN")

                 // Allow Spring Boot error dispatch
                 .requestMatchers("/error").permitAll()

                 // Everything else requires authentication
                 .anyRequest().authenticated()
            )
            
            
           .addFilterBefore(
                    jwtAuthenticationFilter,
                    UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }
}