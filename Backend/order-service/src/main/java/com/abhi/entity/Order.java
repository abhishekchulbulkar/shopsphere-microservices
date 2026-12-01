package com.abhi.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.persistence.Column;
@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name ="orderservice")
public class Order {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;                //order id

    private Long productId;         //which product was select

    private Integer quantity;       //how much quantity
    
    private BigDecimal totalPrice;  //total order amount

    private String status;			//CREATED / CONFIRMED / CANCELLED

    private LocalDateTime orderDate;   //when the order was created
    
 // Identifies the customer who created this order
    @Column(nullable = true)
    private String username;
}

