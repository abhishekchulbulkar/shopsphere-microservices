package com.abhi.gateway.security;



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
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )
            .exceptionHandling(exception -> exception
            	    .authenticationEntryPoint(
            	        (request, response, authException) ->
            	            response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Unauthorized")
            	    )
            	)

            .authorizeHttpRequests(auth -> auth
            		
            	    // Public authentication APIs
            	    .requestMatchers(
            	        "/auth/register",
            	        "/auth/login"
            	    ).permitAll()
            	    
            	    .requestMatchers("/actuator/**")
            	    .permitAll()
            	    
            	    .requestMatchers(
            	    	    "/swagger-ui/**",
            	    	    "/v3/api-docs/**"
            	    	).permitAll()
            	    
            	    .requestMatchers(
            	    	    "/swagger-ui/**",
            	    	    "/v3/api-docs/**"
            	    	).permitAll()
            	    
            	    // Product read operations - USER and ADMIN
            	    .requestMatchers(
            	        org.springframework.http.HttpMethod.GET,
            	        "/api/products/**"
            	    ).hasAnyRole("USER", "ADMIN")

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
            	    ).hasRole("ADMIN")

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
            	    
            	    .requestMatchers(
                    	    "/api/inventory/**"
                    	).hasRole("ADMIN")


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