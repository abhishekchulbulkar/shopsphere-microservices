// stage 2 step 2 for client send the request
package com.abhi.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
@Data
public class InventoryRequest {
	@NotNull(message = "Product ID cannot be null")
	private Long productId ;
	
	@NotNull(message = "product Id can not be null")
	@Min(value = 0, message = "quantity can not be null")
	private Integer quantity;

}
