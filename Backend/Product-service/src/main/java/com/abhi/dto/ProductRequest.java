//step 3 dto for client request to the service
package com.abhi.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ProductRequest {
	@NotBlank(message = "product name can not be empty")
	private String name;
	
	@NotBlank(message = "product Description can not be empty")
    private String description;

	@NotNull(message = "product price can not be null")
	@DecimalMin(value = "0.0", inclusive = false, message = "price must be greater than zero")
    private BigDecimal price;
	
	@NotNull(message = "product quantity can not be null")
	@Min(value = 0, message = "quantity can not be negative")
    private Integer quantity;
	
	@NotBlank(message = "Product category cannot be empty")
	private String category;
	
}



/*
 * Why use a productRequest ?
 * 
 * LATER when a frontend send the product details -> spring boot receved the request from the 
 * 	productREquest and convrert into product entity and sent to the database 
 * 
 *  // we are not taking tge id beacause client do not send the id becayse database genarte automcatically
 * 
 * 
 * */
