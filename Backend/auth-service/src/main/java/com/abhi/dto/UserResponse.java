
package com.abhi.dto;

public class UserResponse {

    private Long id;
    private String fullName;
    private String username;
    private String email;
    private String role;

    public UserResponse() {
    }

    public UserResponse(
            Long id,
            String fullName,
            String username,
            String email,
            String role) {

        this.id = id;
        this.fullName = fullName;
        this.username = username;
        this.email = email;
        this.role = role;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }
}
