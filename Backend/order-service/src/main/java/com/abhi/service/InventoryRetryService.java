package com.abhi.service;

import org.springframework.stereotype.Service;

import com.abhi.client.InventoryClient;
import com.abhi.exception.InventoryServiceUnavailableException;

import io.github.resilience4j.retry.annotation.Retry;
import io.github.resilience4j.spring6.fallback.FallbackMethod;

@Service
public class InventoryRetryService {
	
	private final InventoryClient inventoryClient; //injection
	
	public InventoryRetryService(InventoryClient inventoryClient) 
	{
		this.inventoryClient=inventoryClient;       //constructor onjection
	}
	
	@Retry(name = "inventoryRetry",
			fallbackMethod ="checkStockFallback")
	public Boolean checkStock(Long ProductId , Integer quantity) 
	{
		IO.println("Calling Inventory Service...");
		return inventoryClient.checkStock(ProductId, quantity);
	}
	
	//=======================================================
	public Boolean checkStockFallback(
	        Long productId,
	        Integer quantity,
	        Exception exception) {

	    System.out.println(
	        "All retry attempts failed. Inventory Service unavailable."
	    );

	    throw new InventoryServiceUnavailableException(
	        "Inventory Service is currently unavailable. Please try again later."
	    );
	}
	  
	  //=======================================================================

}
