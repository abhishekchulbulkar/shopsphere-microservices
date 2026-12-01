
package com.abhi.entiry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "users")
@NoArgsConstructor
@AllArgsConstructor
@Data
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Customer's full name
    @Column(nullable = false)
    private String fullName;

    // Unique login username
    @Column(nullable = false, unique = true)
    private String username;

    // Customer's unique email address
    @Column(nullable = false, unique = true)
    private String email;

    // BCrypt encrypted password
    @Column(nullable = false)
    private String password;

    // USER or ADMIN
    @Column(nullable = false)
    private String role;

}
