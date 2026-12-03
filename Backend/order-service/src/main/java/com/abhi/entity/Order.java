
package com.abhi.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "orderservice")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long productId;

    private Integer quantity;

    private BigDecimal totalPrice;

    private String status;

    private LocalDateTime orderDate;

    @Column(nullable = true)
    private String username;

    // Delivery information
    private String fullName;

    private String phone;

    @Column(length = 500)
    private String addressLine;

    private String city;

    private String state;

    private String pincode;

    // Payment information
    private String paymentMethod;

    private String paymentStatus;
}
