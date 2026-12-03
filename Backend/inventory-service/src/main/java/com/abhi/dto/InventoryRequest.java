// stage 2 step 2 for client send the request
package com.abhi.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
@Data
public class InventoryRequest {
	@NotNull(message = "Product ID cannot be null")
	private Long productId ;
	
	@NotNull(message = "Quantity cannot be null")
	@Min(value = 0, message = "Quantity cannot be negative")
	private Integer quantity;

}
